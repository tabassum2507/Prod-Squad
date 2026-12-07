"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import AiNote from "@/components/AiNote";
import Scorecard from "@/components/Scorecard";
import { PRACTICE_TRACKS, ROLE_LEVELS, getTrack, type PracticeTrack, type RoleLevel } from "@/lib/catalog";
import { QUESTION_BANK, RUBRICS, SCORE_SCALE } from "@/lib/rubrics";
import { averageScore, type Feedback } from "@/lib/feedback";
import { addAttempt } from "@/lib/progress";
import ErrorCard from "@/components/ErrorCard";
import { errorFromResponse, errorFromThrown, timedFetch, type AiError } from "@/lib/aiErrors";

const MAX_CHARS = 3000;
type Phase = "setup" | "answering" | "grading" | "graded";

const GRADING_MESSAGES = [
  "Reading your answer carefully…",
  "Checking it against the rubric…",
  "Finding the quotable bits…",
  "Drafting a follow-up question…",
  "The free AI tier can be slow at busy times. Almost there…",
];

// Client-side limits, a little above the server's own (question: 55s budget; grading: 105s budget).
const QUESTION_TIMEOUT_MS = 70_000;
const GRADE_TIMEOUT_MS = 125_000;

/** Thrown by callApi; carries a typed error for the ErrorCard. */
class ApiFailure extends Error {
  constructor(public info: AiError) {
    super(info.message);
  }
}

/** POST to /api/practice with a timeout. `onStart` receives a stop() for Cancel buttons. */
async function callApi<T>(body: object, timeoutMs: number, onStart?: (stop: () => void) => void): Promise<T> {
  const req = timedFetch(
    "/api/practice",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    timeoutMs
  );
  onStart?.(req.stop);
  let res: Response;
  try {
    res = await req.promise;
  } catch (e) {
    throw new ApiFailure(errorFromThrown(e, req.reason()));
  }
  if (!res.ok) throw new ApiFailure(await errorFromResponse(res));
  try {
    return (await res.json()) as T;
  } catch {
    throw new ApiFailure({ type: "service", message: "We couldn't read the interviewer's response. Please try again." });
  }
}

const toAiError = (e: unknown): AiError =>
  e instanceof ApiFailure ? e.info : { type: "service", message: "Something went wrong. Please try again." };

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg border-2 px-4 py-2 text-sm font-semibold transition ${
        active ? "border-gold bg-navy text-white" : "border-navy/20 bg-white text-navy hover:border-navy/50"
      }`}
    >
      {children}
    </button>
  );
}

const isPracticeTrack = (t: string | null): t is PracticeTrack => !!t && (PRACTICE_TRACKS as readonly string[]).includes(t);
const isLevel = (l: string | null): l is RoleLevel => !!l && (ROLE_LEVELS as readonly string[]).includes(l);

export default function PracticeClient() {
  const params = useSearchParams();
  const [track, setTrack] = useState<PracticeTrack>("product-sense");
  const [level, setLevel] = useState<RoleLevel>("APM");
  const [phase, setPhase] = useState<Phase>("setup");
  const [question, setQuestion] = useState("");
  const [isFollowUp, setIsFollowUp] = useState(false);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  // Which request failed decides the recovery buttons (Retry + Edit answer, or Retry + Dismiss).
  const [error, setError] = useState<{ info: AiError; action: "grade" | "question" } | null>(null);
  const [surprising, setSurprising] = useState(false);
  const [gradingMsg, setGradingMsg] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const answerRef = useRef<HTMLTextAreaElement>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const trackInfo = getTrack(track);

  // Deep links from lessons: /practice?track=analytics&q=...
  useEffect(() => {
    const t = params.get("track");
    const q = params.get("q");
    const l = params.get("level");
    if (isPracticeTrack(t)) setTrack(t);
    if (isLevel(l)) setLevel(l);
    if (q && isPracticeTrack(t)) startQuestion(q.slice(0, 1000));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    if (phase !== "grading") return;
    setGradingMsg(0);
    const t = setInterval(() => setGradingMsg((m) => Math.min(m + 1, GRADING_MESSAGES.length - 1)), 3500);
    return () => clearInterval(t);
  }, [phase]);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  // Focus from an effect, i.e. after React has re-rendered: the textarea is disabled while
  // grading, so focusing it in the same tick as the phase change would silently do nothing.
  const [focusRequest, setFocusRequest] = useState(0);
  const focusAnswer = () => setFocusRequest((n) => n + 1);
  useEffect(() => {
    if (focusRequest) answerRef.current?.focus();
  }, [focusRequest]);

  // Cancel any in-flight request when leaving the page.
  useEffect(() => () => stopRef.current?.(), []);

  function startQuestion(q: string, followUp = false) {
    setQuestion(q);
    setIsFollowUp(followUp);
    setAnswer("");
    setFeedback(null);
    setError(null);
    setPhase("answering");
  }

  function randomBankQuestion() {
    const bank = QUESTION_BANK[track];
    const options = bank.filter((q) => q !== question);
    startQuestion(options[Math.floor(Math.random() * options.length)]);
    scrollTop();
  }

  async function surpriseMe() {
    if (surprising) return;
    setError(null);
    setSurprising(true);
    try {
      const data = await callApi<{ question: string }>({ action: "question", track, level }, QUESTION_TIMEOUT_MS, (stop) => {
        stopRef.current = stop;
      });
      startQuestion(data.question);
      scrollTop();
      focusAnswer();
    } catch (e) {
      setError({ info: toAiError(e), action: "question" });
      scrollTop();
    } finally {
      stopRef.current = null;
      setSurprising(false);
    }
  }

  async function submit() {
    if (phase === "grading") return;
    setError(null);
    setPhase("grading");
    let graded = false;
    try {
      const data = await callApi<{ feedback: Feedback }>(
        { action: "grade", track, level, question, answer, isFollowUp },
        GRADE_TIMEOUT_MS,
        (stop) => {
          stopRef.current = stop;
        }
      );
      graded = true;
      setFeedback(data.feedback);
      setPhase("graded");
      addAttempt({
        track,
        level,
        question,
        isFollowUp,
        average: averageScore(data.feedback),
        scores: Object.fromEntries(data.feedback.scores.map((s) => [s.dimension, s.score])),
      });
      scrollTop();
    } catch (e) {
      setError({ info: toAiError(e), action: "grade" });
    } finally {
      // Never leave the page stuck in "grading": the answer stays editable and focused.
      stopRef.current = null;
      if (!graded) {
        setPhase("answering");
        focusAnswer();
      }
    }
  }

  const tooLong = answer.length > MAX_CHARS;
  const tooShort = answer.trim().length < 20;

  return (
    <div ref={topRef} className="mt-8 scroll-mt-[128px] space-y-6 lg:scroll-mt-[104px]">
      {error && (
        <ErrorCard error={error.info}>
          <button
            type="button"
            onClick={() => (error.action === "grade" ? submit() : surpriseMe())}
            disabled={phase === "grading" || surprising}
            className="btn btn-primary btn-sm"
          >
            Retry
          </button>
          {error.action === "grade" ? (
            <button
              type="button"
              onClick={() => {
                setError(null);
                focusAnswer();
              }}
              className="btn btn-secondary btn-sm"
            >
              Edit answer
            </button>
          ) : (
            <button type="button" onClick={() => setError(null)} className="btn btn-secondary btn-sm">
              Dismiss
            </button>
          )}
        </ErrorCard>
      )}

      {phase === "setup" && (
        <section className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold">1. Pick a track</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRACTICE_TRACKS.map((t) => {
              const info = getTrack(t);
              return (
                <Chip key={t} active={t === track} onClick={() => setTrack(t)}>
                  {info?.name}
                </Chip>
              );
            })}
          </div>
          <h2 className="mt-6 text-xl font-bold">2. Pick your level</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {ROLE_LEVELS.map((l) => (
              <Chip key={l} active={l === level} onClick={() => setLevel(l)}>{l}</Chip>
            ))}
          </div>
          <h2 className="mt-6 text-xl font-bold">3. Choose a question</h2>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => (surprising ? stopRef.current?.() : surpriseMe())}
              className="btn btn-primary"
            >
              {surprising ? "Your interviewer is thinking… (cancel)" : "Surprise me (AI)"}
            </button>
            <button
              type="button"
              onClick={randomBankQuestion}
              className="btn btn-secondary"
            >
              Random from the bank
            </button>
          </div>
          <ul className="mt-4 space-y-2">
            {QUESTION_BANK[track].map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => startQuestion(q)}
                  className="w-full rounded-xl border border-navy/10 bg-cream/50 px-4 py-3 text-left text-sm transition hover:border-gold hover:bg-gold/10"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {phase !== "setup" && (
        <section className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 eyebrow">
            <span>{trackInfo?.name}</span>
            <span className="text-navy/30">•</span>
            <span>{level}</span>
            {isFollowUp && (
              <>
                <span className="text-navy/30">•</span>
                <span>Follow-up</span>
              </>
            )}
          </div>
          <p className="mt-3 font-serif text-2xl font-medium leading-snug">{question}</p>

          {phase !== "graded" ? (
            <>
              <label htmlFor="answer" className="mt-6 block text-sm font-medium text-navy/80">
                Your answer: talk it through like you would out loud. Structure counts!
              </label>
              <textarea
                id="answer"
                ref={answerRef}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                disabled={phase === "grading"}
                rows={12}
                placeholder="I'd start by clarifying the goal…"
                className="mt-2 w-full resize-y rounded-xl border border-navy/20 bg-cream/50 p-4 text-base leading-relaxed outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40 disabled:opacity-60"
              />
              <div className="mt-1 flex justify-between gap-3 text-xs">
                <span className="text-navy/50">{tooShort && answer.length > 0 ? "Keep going: a couple of sentences at least." : ""}</span>
                <span className={tooLong ? "font-semibold text-red-700" : "text-navy/50"}>
                  {answer.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
                </span>
              </div>
              <AiNote className="mt-1" />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={submit}
                  disabled={phase === "grading" || tooLong || tooShort}
                  className="btn btn-primary btn-lg"
                >
                  {phase === "grading" ? GRADING_MESSAGES[gradingMsg] : "Submit for grading"}
                </button>
                {phase === "grading" ? (
                  <button type="button" onClick={() => stopRef.current?.()} className="btn btn-secondary btn-lg">
                    Cancel
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setPhase("setup");
                    }}
                    className="btn btn-secondary btn-lg"
                  >
                    Pick a different question
                  </button>
                )}
              </div>
            </>
          ) : (
            <details className="mt-4 text-sm text-navy/70">
              <summary className="cursor-pointer font-medium">Show my answer</summary>
              <p className="mt-2 whitespace-pre-wrap rounded-xl bg-cream p-4">{answer}</p>
            </details>
          )}
        </section>
      )}

      {phase === "graded" && feedback && (
        <>
          <Scorecard feedback={feedback} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                startQuestion(feedback.followUp, true);
                scrollTop();
              }}
              className="btn btn-gold btn-lg"
            >
              Answer the follow-up
            </button>
            <button type="button" onClick={randomBankQuestion} className="btn btn-primary btn-lg">
              New question
            </button>
            <button type="button" onClick={() => setPhase("setup")} className="btn btn-secondary btn-lg">
              Change track or level
            </button>
          </div>
          <p className="text-sm text-navy/60">
            Saved to your <Link href="/progress" className="font-medium underline decoration-gold underline-offset-4">squad stats</Link>.
          </p>
        </>
      )}

      <section id="rubric" className="card p-6 sm:p-8">
        <h2 className="text-2xl font-bold">How you&apos;re graded: {trackInfo?.name}</h2>
        <p className="mt-2 text-navy/75">
          No secret sauce. The AI interviewer scores every answer 1–5 on each of these dimensions, calibrated to the
          level you picked, and it has to quote your own words when it gives feedback.
        </p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {RUBRICS[track].map((d) => (
            <div key={d.name} className="rounded-xl bg-cream p-4">
              <dt className="font-semibold">{d.name}</dt>
              <dd className="mt-1 text-sm text-navy/75">{d.description}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-6 font-bold">The scale</h3>
        <ul className="mt-2 grid gap-1 text-sm text-navy/75 sm:grid-cols-2">
          {SCORE_SCALE.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>
    </div>
  );
}
