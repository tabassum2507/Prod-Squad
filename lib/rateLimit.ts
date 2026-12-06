import "server-only";

// Fixed-window, in-memory rate limit: 20 AI requests per IP per hour, shared by
// every AI route (chat, question generation, grading). Kept on globalThis so all
// routes in the same server process share one map. On serverless (Vercel) each
// warm instance keeps its own map, so the limit is per instance, not global.

const WINDOW_MS = 60 * 60 * 1000;
export const LIMIT = 20;

type Entry = { count: number; resetAt: number };
const store = globalThis as unknown as { __prodSquadHits?: Map<string, Entry> };
const hits = (store.__prodSquadHits ??= new Map<string, Entry>());

export function checkRateLimit(ip: string): { ok: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, v] of hits) if (v.resetAt <= now) hits.delete(key);
  }
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, remaining: LIMIT - 1, resetAt: now + WINDOW_MS };
  }
  if (entry.count >= LIMIT) return { ok: false, remaining: 0, resetAt: entry.resetAt };
  entry.count += 1;
  return { ok: true, remaining: LIMIT - entry.count, resetAt: entry.resetAt };
}

export function rateLimitMessage(resetAt: number) {
  const mins = Math.max(1, Math.ceil((resetAt - Date.now()) / 60000));
  return `You're on a roll! You've hit the limit of ${LIMIT} AI requests per hour. Take a breather and come back in about ${mins} min.`;
}
