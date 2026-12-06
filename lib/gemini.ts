import "server-only";
import { ApiError, FinishReason, GoogleGenAI, type GenerateContentResponse } from "@google/genai";

// The one place to change the model: the current Gemini Flash model.
// (Google's `gemini-flash-latest` alias isn't served for every key / API version,
// so we pin an explicit ID. Update it when a newer Flash ships.)
export const MODEL = "gemini-3.8-flash";

export const MAX_INPUT_CHARS = 3000;
export const QUOTA_MESSAGE = "The squad is taking a breather — free AI quota reached. Try again in a bit.";

let client: GoogleGenAI | null = null;
export function getGemini() {
  if (!client) client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }); // server-side only
  return client;
}

export const hasGeminiKey = () => Boolean(process.env.GEMINI_API_KEY);

/** Thrown with a message that's safe to show users. */
export class FriendlyError extends Error {
  constructor(message: string, public status = 502) {
    super(message);
  }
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

/** Map any error from a Gemini call to a user-facing message + HTTP status. */
export function toFriendly(err: unknown): { message: string; status: number } {
  if (err instanceof FriendlyError) return { message: err.message, status: err.status };
  if (err instanceof ApiError) {
    console.error(`Gemini API error ${err.status}:`, err.message.slice(0, 500));
    if (err.status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(err.message)) return { message: QUOTA_MESSAGE, status: 429 };
    if (err.status === 401 || err.status === 403 || (err.status === 400 && /api key/i.test(err.message))) {
      return { message: "The AI isn't configured correctly. (Server API key problem.)", status: 500 };
    }
    return { message: "The AI hit a snag. Please try again in a moment.", status: 502 };
  }
  console.error(err);
  return { message: "Something unexpected went wrong. Please try again.", status: 500 };
}

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}
