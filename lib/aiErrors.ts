// Shared by the API routes and the client: error types, their labels, and the
// marker the chat stream uses to report an error after it has started streaming.

/**
 * timeout: the AI took too long · quota: free AI quota (or our hourly limit) reached
 * config: server misconfiguration (key, model, region) · service: the AI service errored
 * network: the browser couldn't reach our server · input: the request itself was invalid
 */
export type ErrorType = "timeout" | "quota" | "config" | "service" | "network" | "input" | "stopped";

export const ERROR_LABELS: Record<ErrorType, string> = {
  timeout: "AI took too long",
  quota: "Free AI quota reached",
  config: "Server config issue",
  service: "AI service error",
  network: "Connection problem",
  input: "Check your input",
  stopped: "Stopped",
};

/** Ends a chat stream that failed mid-answer: marker + JSON {type, message, debug?}. */
export const STREAM_ERROR_MARKER = "\u0000SQUAD_ERROR:";

export type AiError = { type: ErrorType; message: string; debug?: unknown };

const TYPES = Object.keys(ERROR_LABELS) as ErrorType[];
export const asErrorType = (t: unknown, fallback: ErrorType = "service"): ErrorType =>
  TYPES.includes(t as ErrorType) ? (t as ErrorType) : fallback;

/** Turn a failed fetch Response into an AiError (reads {error, type, debug} JSON when present). */
export async function errorFromResponse(res: Response): Promise<AiError> {
  const data = await res.json().catch(() => ({}) as Record<string, unknown>);
  const byStatus: ErrorType =
    res.status === 429 ? "quota" : res.status === 504 ? "timeout" : res.status === 400 ? "input" : "service";
  return {
    type: asErrorType(data.type, byStatus),
    message: typeof data.error === "string" ? data.error : `The server returned an error (HTTP ${res.status}).`,
    debug: data.debug,
  };
}

/** Why our own AbortController fired: a timer, or the user (Stop / New chat). */
export type AbortReason = "timeout" | "user" | null;

/** Turn a thrown fetch/stream error into an AiError. */
export function errorFromThrown(err: unknown, reason: AbortReason): AiError {
  if (reason === "timeout") {
    return { type: "timeout", message: "No response after a long wait. The free AI tier is probably busy, so try again in a minute." };
  }
  if (reason === "user") return { type: "stopped", message: "You stopped this request before the AI answered." };
  if (err instanceof Error && err.name === "AbortError") return { type: "network", message: "The request was cancelled. Try again." };
  return { type: "network", message: "Couldn't reach the server. Check your connection and try again." };
}

/**
 * fetch with a timeout: aborts if no response arrives within `ms`.
 * Returns the controller and a `reason` getter so callers can tell timeouts from user stops.
 */
export function timedFetch(url: string, init: RequestInit, ms: number, external?: AbortController) {
  const ctrl = external ?? new AbortController();
  let reason: AbortReason = null;
  const timer = setTimeout(() => {
    reason = "timeout";
    ctrl.abort();
  }, ms);
  const promise = fetch(url, { ...init, signal: ctrl.signal }).finally(() => clearTimeout(timer));
  return {
    promise,
    ctrl,
    reason: () => reason,
    stop: () => {
      reason = "user";
      ctrl.abort();
    },
  };
}
