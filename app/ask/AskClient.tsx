"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AiNote from "@/components/AiNote";
import { findLesson } from "@/lib/catalog";
import { renderMarkdown } from "@/lib/markdown";

const MAX_CHARS = 3000;
const HISTORY = 6;
const SESSION_KEY = "prodsquad.chat.v1";

type Source = { title: string; href: string; track: string };
type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  error?: string;
  streaming?: boolean;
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
  if (message.error) {
    return <p className="text-red-800">{message.error}</p>;
  }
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
  const lessonInfo = lesson ? findLesson(lesson) : undefined;

  // Restore this tab's conversation.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "[]");
      if (Array.isArray(saved)) setMessages(saved.filter((m: Message) => !m.streaming));
    } catch {}
  }, []);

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

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy || question.length > MAX_CHARS) return;
      const userMsg: Message = { id: newId(), role: "user", content: question };
      const botId = newId();
      const history = [...messages.filter((m) => !m.error), userMsg].slice(-HISTORY).map(({ role, content }) => ({ role, content }));
      setMessages((m) => [...m, userMsg, { id: botId, role: "assistant", content: "", streaming: true }]);
      setInput("");
      setBusy(true);

      const update = (patch: Partial<Message> | ((m: Message) => Partial<Message>)) =>
        setMessages((all) => all.map((m) => (m.id === botId ? { ...m, ...(typeof patch === "function" ? patch(m) : patch) } : m)));

      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, lesson: lesson ?? undefined }),
        });
        if (!res.ok || !res.body) {
          const data = await res.json().catch(() => ({}));
          update({ error: data.error ?? "Something went wrong. Please try again.", streaming: false });
          return;
        }
        let sources: Source[] = [];
        try {
          sources = JSON.parse(decodeURIComponent(res.headers.get("X-Sources") ?? "%5B%5D"));
        } catch {}

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          const piece = decoder.decode(value, { stream: true });
          update((m) => ({ content: m.content + piece }));
        }
        update({ streaming: false, sources });
      } catch {
        update({ error: "Couldn't reach the squad. Check your connection and try again.", streaming: false });
      } finally {
        setBusy(false);
        textareaRef.current?.focus();
      }
    },
    [busy, messages, lesson]
  );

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
            {messages.length > 0 && !busy && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  sessionStorage.removeItem(SESSION_KEY);
                }}
                className="text-xs font-medium text-navy/60 underline hover:text-navy"
              >
                Clear chat
              </button>
            )}
            <button
              type="submit"
              disabled={busy || !input.trim() || tooLong}
              className="btn btn-primary btn-sm"
            >
              {busy ? "Thinking…" : "Ask →"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
