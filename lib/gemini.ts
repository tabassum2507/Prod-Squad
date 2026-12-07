import "server-only";
import { ApiError, FinishReason, GoogleGenAI, ThinkingLevel, type GenerateContentResponse, type ThinkingConfig } from "@google/genai";
import type { ErrorType } from "./aiErrors";

// The one place to change the model: the current Gemini Flash model.
// (Google's `gemini-flash-latest` alias isn't served for every key / API version,
// so we pin an explicit ID. Run `npm run check-models` to see what your key can use.)
export const MODEL = "gemini-3.8-flash";

/**
 * Thinking settings that match MODEL's generation:
 * - Gemini 3+ takes `thinkingLevel` (LOW keeps latency down).
 * - Gemini 2.x takes `thinkingBudget` (in tokens) and rejects `thinkingLevel`.
 * - Anything else (Gemma, unknown IDs): no thinking config at all.
 */
export function thinkingFor(model: string = MODEL): ThinkingConfig | undefined {
  const major = Number(model.match(/^gemini-(\d+)/)?.[1]);
  if (major >= 3) return { thinkingLevel: ThinkingLevel.LOW };
  if (major === 2 && /flash/.test(model)) return { thinkingBudget: 1024 };
  return undefined;
}

export const MAX_INPUT_CHARS = 3000;
export const QUOTA_MESSAGE = "The squad is taking a breather — free AI quota reached. Try again in a bit.";

let client: GoogleGenAI | null = null;
export function getGemini() {
  if (!client) client = new GoogleGenAI({ apiKey: geminiKey() }); // server-side only
  return client;
}

/** The API key, trimmed of whitespace and stray quotes (common when pasting into Vercel's env UI). */
function geminiKey() {
  return process.env.GEMINI_API_KEY?.trim().replace(/^(['"])(.*)\1$/, "$2") || undefined;
}
export const hasGeminiKey = () => Boolean(geminiKey());

/** Thrown with a message that's safe to show users. */
export class FriendlyError extends Error {
  constructor(message: string, public status = 502, public type: ErrorType = "service") {
    super(message);
  }
}

// ---------------------------------------------------------------------------
// Fallback + timeouts.
// Flash models regularly return 503 UNAVAILABLE ("high demand") or simply hang
// under load. Without a timeout the call runs until the platform kills the
// function, so each model gets a time limit, and a busy or slow primary falls
// back to a lighter model that's usually free.
// ---------------------------------------------------------------------------

/** Tried in order when MODEL is overloaded, slow or unavailable. Also checked by `npm run check-models`. */
export const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

/** Which model raised an error, so logs name the right one after a fallback. */
const errorModel = new WeakMap<object, string>();

/** Raised when a model doesn't answer within its time limit. */
export class GeminiTimeoutError extends Error {
  constructor(public model: string, public ms: number) {
    super(`${model} did not respond within ${ms}ms`);
    this.name = "GeminiTimeoutError";
  }
}

/**
 * Errors worth retrying on the next model: overload, server errors, timeouts, model missing,
 * and quota (429): free-tier quotas are per model, so a Lite model usually still has room.
 */
function shouldFallBack(err: unknown) {
  if (err instanceof GeminiTimeoutError) return true;
  return err instanceof ApiError && [404, 429, 500, 503, 504].includes(err.status);
}

type Params = Parameters<GoogleGenAI["models"]["generateContent"]>[0];
type Opts = { timeoutMs: number; deadline?: number };

async function tryModels<T>(params: Omit<Params, "model">, opts: Opts, call: (p: Params) => Promise<T>) {
  let lastErr: unknown;
  for (const model of [MODEL, ...FALLBACK_MODELS]) {
    const remaining = opts.deadline ? opts.deadline - Date.now() : Infinity;
    const ms = Math.min(opts.timeoutMs, remaining);
    if (ms < 3000) break; // not enough time left for a useful attempt
    const ctrl = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      ctrl.abort();
    }, ms);
    try {
      const thinkingConfig = thinkingFor(model);
      const config = { ...params.config, abortSignal: ctrl.signal, ...(thinkingConfig ? { thinkingConfig } : {}) };
      return { value: await call({ ...params, model, config }), model, clear: () => clearTimeout(timer) };
    } catch (err) {
      clearTimeout(timer);
      lastErr = timedOut ? new GeminiTimeoutError(model, ms) : err;
      if (lastErr && typeof lastErr === "object") errorModel.set(lastErr, model);
      if (!shouldFallBack(lastErr)) throw lastErr;
      console.warn(`[gemini] ${model} failed (${describeError(lastErr).message.slice(0, 200)}); trying the next model`);
    }
  }
  throw lastErr ?? new GeminiTimeoutError(MODEL, 0);
}

/** generateContent with a per-model time limit and automatic fallback. Sets thinkingConfig per model. */
export async function generateWithFallback(params: Omit<Params, "model">, opts: Opts) {
  const { value, model, clear } = await tryModels(params, opts, (p) => getGemini().models.generateContent(p));
  clear();
  return { res: value, model };
}

/**
 * generateContentStream with fallback. The time limit covers opening the stream and
 * receiving the first chunk; once text is flowing it's left to finish.
 */
export async function streamWithFallback(params: Omit<Params, "model">, opts: Opts) {
  const { value, model, clear } = await tryModels(params, opts, async (p) => {
    const stream = await getGemini().models.generateContentStream(p);
    const first = await stream.next();
    return { stream, first };
  });
  clear(); // first chunk arrived: stop the timer so it can't abort mid-answer
  async function* all(): AsyncGenerator<GenerateContentResponse> {
    if (!value.first.done) yield value.first.value;
    yield* value.stream;
  }
  return { stream: all(), model };
}

const BLOCKED = new Set<FinishReason | undefined>([
  FinishReason.SAFETY,
  FinishReason.BLOCKLIST,
  FinishReason.PROHIBITED_CONTENT,
  FinishReason.SPII,
  FinishReason.RECITATION,
]);

export function isBlocked(res: GenerateContentResponse) {
  return Boolean(res.promptFeedback?.blockReason) || BLOCKED.has(res.candidates?.[0]?.finishReason);
}

const IS_DEV = process.env.NODE_ENV !== "production";

/** Everything useful about a Gemini failure, for logs (and dev responses). Never includes the API key. */
export function describeError(err: unknown) {
  if (err instanceof ApiError) {
    let details: unknown = undefined;
    // The SDK puts the raw JSON error body in the message; pull out the structured part if present.
    const json = err.message.match(/\{[\s\S]*\}/)?.[0];
    if (json) {
      try {
        details = JSON.parse(json);
      } catch {
        /* not JSON; the raw message is still logged */
      }
    }
    return { kind: "ApiError", status: err.status, message: err.message, details, model: errorModel.get(err) ?? MODEL };
  }
  if (err instanceof GeminiTimeoutError) return { kind: err.name, message: err.message, model: err.model };
  if (err instanceof Error) return { kind: err.name, message: err.message, stack: err.stack, model: MODEL };
  return { kind: typeof err, message: String(err), model: MODEL };
}

/** A user-facing error with its type (see lib/aiErrors.ts), so the UI can say something specific. */
export type Friendly = { message: string; status: number; type: ErrorType; debug?: unknown };

/** Map any error from a Gemini call to a user-facing message, HTTP status and type, logging the full error. */
export function toFriendly(err: unknown, where = "gemini"): Friendly {
  if (err instanceof FriendlyError) return { message: err.message, status: err.status, type: err.type };
  const info = describeError(err);
  // Full error (status, message, parsed details, model) for the server console / Vercel logs.
  console.error(`[${where}] Gemini call failed:`, JSON.stringify(info, null, 2));
  const debug = IS_DEV ? info : undefined;

  if (err instanceof ApiError) {
    if (err.status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(err.message)) return { message: QUOTA_MESSAGE, status: 429, type: "quota", debug };
    if (err.status === 401 || err.status === 403 || (err.status === 400 && /api key/i.test(err.message))) {
      return { message: "The server's Gemini API key was rejected. Check GEMINI_API_KEY.", status: 500, type: "config", debug };
    }
    if (err.status === 404) {
      return { message: `The AI model isn't available to this server's API key (${info.model}). Run npm run check-models.`, status: 500, type: "config", debug };
    }
    if (err.status === 400 && /location is not supported|FAILED_PRECONDITION/i.test(err.message)) {
      return { message: "The Gemini API isn't available from this server's region.", status: 500, type: "config", debug };
    }
    if (err.status === 503 || err.status === 500 || err.status === 504) {
      return { message: "Google's AI servers are busy right now. Give it a minute and try again.", status: 503, type: "service", debug };
    }
    return { message: "The AI service returned an error. Please try again in a moment.", status: 502, type: "service", debug };
  }
  if (err instanceof GeminiTimeoutError) {
    return { message: "The AI didn't answer in time. It's usually busy for a minute or two, so try again shortly.", status: 504, type: "timeout", debug };
  }
  return { message: "Something unexpected went wrong on the server. Please try again.", status: 500, type: "service", debug };
}

/** JSON error response with a type; includes the full Gemini error under `debug` in development only. */
export function errorJson(f: { message: string; status: number; type: ErrorType; debug?: unknown }) {
  return Response.json({ error: f.message, type: f.type, ...(f.debug ? { debug: f.debug } : {}) }, { status: f.status });
}

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}
