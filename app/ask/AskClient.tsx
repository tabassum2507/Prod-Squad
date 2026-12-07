"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AiNote from "@/components/AiNote";
import ErrorCard from "@/components/ErrorCard";
import { findLesson } from "@/lib/catalog";
import { renderMarkdown } from "@/lib/markdown";
import { STREAM_ERROR_MARKER, asErrorType, errorFromResponse, errorFromThrown, type AbortReason, type AiError } from "@/lib/aiErrors";

const MAX_CHARS = 3000;
const HISTORY = 6;
const SESSION_KEY = "prodsquad.chat.v2";
// The server gives Gemini up to 45s (with fallbacks) to start answering; allow for that plus overhead.
const FIRST_RESPONSE_MS = 70_000;
// Once streaming, give up if nothing arrives for this long.
const STALL_MS = 35_000;

type Source = { title: string; href: string; track: string };
type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  /** Set when the answer failed; the exchange is then left out of the chat history. */
  error?: AiError;
  streaming?: boolean;
  /** For assistant messages: the id of the question it answers. */
  forId?: string;
};

const STARTERS = [
  "How do I answer a metric drop question?",
  "What's the difference between RAG and fine-tuning?",
  "How do I prepare for an APM interview in 2 weeks?",
  "How should I structure a product design answer?",
  "What makes a strong STAR story?",
  "How would I explain evals in an AI PM interview?",
  "Explain caching like I'm a PM",
  "How do I answer a system design question?",
];

const newId = () => Math.random().toString(36).slice(2, 10);

const WAITING = [
  "Checking the playbook…",
  "Pulling the most relevant lessons…",
  "Drafting an answer…",
  "The free AI tier can be slow at busy times. Hang tight…",
];

function useWaitingMessage(active: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    setI(0);
    const t = setInterval(() => setI((n) => Math.min(n + 1, WAITING.length - 1)), 4000);
    return () => clearInterval(t);
  }, [active]);
  return WAITING[i];
}

function AssistantBody({ message }: { message: Message }) {
  const router = useRouter();
  const waiting = useWaitingMessage(Boolean(message.streaming && !message.content));
  if (!message.content && message.error) return null; // the error card says it all
  if (!message.content && message.streaming) {
    return (
      <p className="flex items-center gap-2 text-navy/60">
        <span className="inline-flex gap-1" aria-hidden>
          <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-gold" />
        </span>
        {waiting}
      </p>
    );
  }
  return (
    <div
      className="prose prose-sm max-w-none prose-headings:font-serif prose-a:decoration-gold prose-a:underline-offset-4 sm:prose-base"
      // Internal links navigate client-side instead of reloading the page.
      onClick={(e) => {
        const a = (e.target as HTMLElement).closest("a");
        const href = a?.getAttribute("href");
        if (href?.startsWith("/") && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          router.push(href);
        }
      }}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(message.content) }}
    />
  );
}

function SourceChips({ message }: { message: Message }) {
  if (!message.sources?.length || message.streaming || message.error) return null;
  const cited = message.sources.filter((s) => message.content.includes(s.href));
  const list = cited.length ? cited : message.sources;
  return (
    <div className="mt-3 border-t border-navy/10 pt-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-navy/50">{cited.length ? "Sources" : "Related lessons"}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {list.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-xs font-medium text-navy transition hover:bg-gold/30"
          >
            {s.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function AskClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const autoSent = useRef(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // Refs mirror state so callbacks (Retry, Edit, the ?q= auto-send) never act on a stale copy.
  const messagesRef = useRef<Message[]>([]);
  const busyRef = useRef(false);
  const inflight = useRef<{ ctrl: AbortController; reason: AbortReason } | null>(null);
  const lessonInfo = lesson ? findLesson(lesson) : undefined;

  const commit = useCallback((next: Message[]) => {
    messagesRef.current = next;
    setMessages(next);
  }, []);

  const focusInput = () => requestAnimationFrame(() => textareaRef.current?.focus());

  // Restore this tab's conversation. An answer that was still streaming when the tab
  // closed becomes a failed one, so it gets Retry / Edit buttons instead of spinning forever.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        commit(
          saved.map((m: Message) =>
            m.streaming ? { ...m, streaming: false, error: { type: "network", message: "This answer was interrupted." } } : m
          )
        );
      }
    } catch {}
  }, [commit]);

  useEffect(() => {
    if (!busy) sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
  }, [messages, busy]);

  useEffect(() => {
    const l = params.get("lesson");
    if (l && findLesson(l)) setLesson(l);
  }, [params]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  // Abort any in-flight request when leaving the page.
  useEffect(() => () => inflight.current?.ctrl.abort(), []);

  const send = useCallback(
    async (text: string, opts: { replace?: string } = {}) => {
      const question = text.trim();
      if (!question || busyRef.current || question.length > MAX_CHARS) return;
      busyRef.current = true;
      setBusy(true);

      // Retry replaces the failed exchange instead of stacking a duplicate below it.
      let base = messagesRef.current;
      if (opts.replace) {
        const failed = base.find((m) => m.id === opts.replace);
        base = base.filter((m) => m.id !== opts.replace && m.id !== failed?.forId);
      }
      // History = successful exchanges only: failed answers AND the questions they failed on are left out.
      const failedQuestions = new Set(base.filter((m) => m.error).map((m) => m.forId));
      const good = base.filter((m) => !m.error && !m.streaming && !failedQuestions.has(m.id));
      const userMsg: Message = { id: newId(), role: "user", content: question };
      const botId = newId();
      const history = [...good, userMsg].slice(-HISTORY).map(({ role, content }) => ({ role, content }));
      commit([...base, userMsg, { id: botId, role: "assistant", content: "", streaming: true, forId: userMsg.id }]);
      setInput("");

      const update = (patch: Partial<Message>) =>
        commit(messagesRef.current.map((m) => (m.id === botId ? { ...m, ...patch } : m)));

      const ctrl = new AbortController();
      const state: { ctrl: AbortController; reason: AbortReason } = { ctrl, reason: null };
      inflight.current = state;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const arm = (ms: number) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.reason = "timeout";
          ctrl.abort();
        }, ms);
      };

      let raw = "";
      try {
        arm(FIRST_RESPONSE_MS);
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, lesson: lesson ?? undefined }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body) {
          update({ error: await errorFromResponse(res), streaming: false });
          return;
        }
        let sources: Source[] = [];
        try {
          sources = JSON.parse(decodeURIComponent(res.headers.get("X-Sources") ?? "%5B%5D"));
        } catch {}

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        for (;;) {
          arm(STALL_MS); // each chunk resets the stall timer
          const { done, value } = await reader.read();
          if (done) break;
          raw += decoder.decode(value, { stream: true });
          const cut = raw.indexOf(STREAM_ERROR_MARKER);
          update({ content: cut >= 0 ? raw.slice(0, cut) : raw });
        }

        // The server reports mid-stream failures with a marker + JSON instead of a status code.
        const cut = raw.indexOf(STREAM_ERROR_MARKER);
        if (cut >= 0) {
          let err: AiError = { type: "service", message: "The answer failed partway through. Try again." };
          try {
            const parsed = JSON.parse(raw.slice(cut + STREAM_ERROR_MARKER.length));
            err = { type: asErrorType(parsed.type), message: String(parsed.message ?? err.message), debug: parsed.debug };
          } catch {}
          update({ content: raw.slice(0, cut), error: err, streaming: false });
        } else {
          update({ streaming: false, sources });
        }
      } catch (e) {
        const cut = raw.indexOf(STREAM_ERROR_MARKER);
        update({ content: cut >= 0 ? raw.slice(0, cut) : raw, error: errorFromThrown(e, state.reason), streaming: false });
      } finally {
        // Always leave the chat usable: clear timers and busy state, then put the cursor back.
        clearTimeout(timer);
        if (inflight.current === state) inflight.current = null;
        busyRef.current = false;
        setBusy(false);
        focusInput();
      }
    },
    [lesson, commit]
  );

  const stop = () => {
    if (!inflight.current) return;
    inflight.current.reason = "user";
    inflight.current.ctrl.abort();
  };

  const retry = (m: Message) => {
    const q = messagesRef.current.find((x) => x.id === m.forId)?.content;
    if (q) send(q, { replace: m.id });
  };

  const editQuestion = (m: Message) => {
    const q = messagesRef.current.find((x) => x.id === m.forId)?.content ?? "";
    commit(messagesRef.current.filter((x) => x.id !== m.id && x.id !== m.forId));
    setInput(q);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(q.length, q.length);
    });
  };

  /** Clear chat: drop the messages, keep the lesson context and anything typed. */
  const clearChat = () => {
    stop();
    commit([]);
    sessionStorage.removeItem(SESSION_KEY);
    focusInput();
  };

  /** New chat: a completely fresh start (no messages, lesson context or draft). */
  const newChat = () => {
    stop();
    commit([]);
    sessionStorage.removeItem(SESSION_KEY);
    setInput("");
    setLesson(null);
    router.replace("/ask", { scroll: false });
    focusInput();
  };

  // "Ask the Squad instead?" from search passes ?q= and sends it once,
  // then drops it from the URL so a refresh doesn't ask again.
  useEffect(() => {
    const q = params.get("q");
    if (q && !autoSent.current) {
      autoSent.current = true;
      send(q.slice(0, MAX_CHARS));
      const l = params.get("lesson");
      router.replace(l ? `/ask?lesson=${encodeURIComponent(l)}` : "/ask", { scroll: false });
    }
  }, [params, send, router]);

  const tooLong = input.length > MAX_CHARS;

  return (
    <div className="mt-8">
      {lessonInfo && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-gold/60 bg-gold/10 px-4 py-2.5 text-sm">
          <span>
            Asking about <Link href={lessonInfo.href} className="font-semibold underline decoration-gold underline-offset-4">{lessonInfo.title}</Link>
          </span>
          <button type="button" onClick={() => setLesson(null)} className="text-navy/60 hover:text-navy" aria-label="Remove lesson context">
            ✕
          </button>
        </div>
      )}

      {messages.length === 0 ? (
        <div className="card p-6">
          <p className="font-serif text-lg font-semibold">Not sure where to start? Try one of these:</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {(lessonInfo
              ? [`Summarise "${lessonInfo.title}" in 5 bullet points`, `What's a common mistake with ${lessonInfo.title.toLowerCase().replace(/^the /, "")}?`, `Give me a practice question on this topic and what a great answer covers`]
              : STARTERS
            ).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-xl border border-navy/15 bg-cream/60 px-4 py-3 text-left text-sm font-medium transition hover:border-gold hover:bg-gold/10"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <ol className="space-y-5" aria-live="polite">
          {messages.map((m) =>
            m.role === "user" ? (
              <li key={m.id} className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-navy px-4 py-3 text-cream">
                {m.content}
              </li>
            ) : (
              <li key={m.id} className="max-w-full rounded-2xl rounded-bl-sm border border-navy/10 bg-paper px-5 py-4 shadow-sm">
                <p className="mb-2 eyebrow">The Squad</p>
                <AssistantBody message={m} />
                {m.error && (
                  <ErrorCard error={m.error} className={m.content ? "mt-3" : ""}>
                    <button type="button" onClick={() => retry(m)} disabled={busy} className="btn btn-primary btn-sm">
                      Retry
                    </button>
                    <button type="button" onClick={() => editQuestion(m)} disabled={busy} className="btn btn-secondary btn-sm">
                      Edit question
                    </button>
                  </ErrorCard>
                )}
                <SourceChips message={m} />
              </li>
            )
          )}
        </ol>
      )}
      <div ref={bottomRef} />

      <form
        className="sticky bottom-0 mt-6 rounded-2xl border border-navy/15 bg-paper/95 p-3 shadow-lg backdrop-blur"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="ask-input" className="sr-only">Your question</label>
        <textarea
          id="ask-input"
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={2}
          placeholder="Ask about frameworks, rounds, AI PM topics…"
          className="w-full resize-none bg-transparent px-2 py-1 outline-none placeholder:text-navy/40"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 px-2">
          <AiNote />
          <div className="flex items-center gap-3">
            <span className={`text-xs ${tooLong ? "font-semibold text-red-700" : "text-navy/50"}`}>
              {input.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
            </span>
            {(messages.length > 0 || lesson) && (
              <>
                <button type="button" onClick={newChat} className="text-xs font-medium text-navy/60 underline hover:text-navy">
                  New chat
                </button>
                {messages.length > 0 && (
                  <button type="button" onClick={clearChat} className="text-xs font-medium text-navy/60 underline hover:text-navy">
                    Clear chat
                  </button>
                )}
              </>
            )}
            {busy ? (
              <button type="button" onClick={stop} className="btn btn-secondary btn-sm" aria-label="Stop the current answer">
                Stop
              </button>
            ) : (
              <button type="submit" disabled={!input.trim() || tooLong} className="btn btn-primary btn-sm">
                Ask →
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
