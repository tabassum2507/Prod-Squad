"use client";

import MiniSearch, { type SearchResult } from "minisearch";
import { SEARCH_FIELDS, SEARCH_OPTIONS, STORE_FIELDS } from "./searchConfig.mjs";

// The index is built from the markdown at build time (scripts/build-content.mjs) and
// served as /search-index.json. It's loaded lazily the first time someone searches.

export type SnippetPart = { text: string; hit: boolean };
export type SearchHit = {
  id: string;
  track: string;
  trackName: string;
  lessonTitle: string;
  heading: string;
  href: string;
  level: string;
  score: number;
  snippet: SnippetPart[];
};
export type SearchFilters = { track?: string; level?: string; limit?: number };

let indexPromise: Promise<MiniSearch> | null = null;

export function loadSearchIndex(): Promise<MiniSearch> {
  if (!indexPromise) {
    indexPromise = fetch("/search-index.json")
      .then((r) => {
        if (!r.ok) throw new Error(`Search index failed to load (${r.status})`);
        return r.text();
      })
      .then((json) => MiniSearch.loadJSON(json, { fields: SEARCH_FIELDS, storeFields: STORE_FIELDS }))
      .catch((e) => {
        indexPromise = null; // allow a retry
        throw e;
      });
  }
  return indexPromise;
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Build a short excerpt around the first match, split into highlighted / plain parts. */
export function makeSnippet(text: string, terms: string[], radius = 90): SnippetPart[] {
  const words = [...new Set(terms.filter((t) => t.length > 1))].sort((a, b) => b.length - a.length);
  if (!words.length) return [{ text: text.slice(0, radius * 2) + (text.length > radius * 2 ? "…" : ""), hit: false }];

  const re = new RegExp(`\\b(${words.map(escapeRegExp).join("|")})`, "gi");
  const first = Math.max(0, text.search(re));
  // Window around the first match, trimmed to whole words.
  let s = Math.max(0, first - radius);
  if (s > 0) {
    const sp = text.indexOf(" ", s);
    if (sp !== -1 && sp < first) s = sp + 1;
  }
  let e = Math.min(text.length, first + Math.round(radius * 1.6));
  if (e < text.length) {
    const sp = text.lastIndexOf(" ", e);
    if (sp > first) e = sp;
  }
  const excerpt = (s > 0 ? "…" : "") + text.slice(s, e) + (e < text.length ? "…" : "");

  const parts: SnippetPart[] = [];
  let last = 0;
  for (const m of excerpt.matchAll(re)) {
    const i = m.index ?? 0;
    if (i < last) continue; // inside a word we already highlighted
    if (i > last) parts.push({ text: excerpt.slice(last, i), hit: false });
    // Highlight the whole word the match starts (e.g. "metric" → "metrics").
    const wordEnd = excerpt.slice(i).search(/[^\p{L}\p{N}'-]/u);
    const stop = wordEnd < 0 ? excerpt.length : i + wordEnd;
    parts.push({ text: excerpt.slice(i, stop), hit: true });
    last = stop;
  }
  if (last < excerpt.length) parts.push({ text: excerpt.slice(last), hit: false });
  return parts;
}

export function runSearch(index: MiniSearch, query: string, filters: SearchFilters = {}): SearchHit[] {
  const q = query.trim();
  if (q.length < 2) return [];
  const limit = filters.limit ?? 50;
  const filter = (r: SearchResult) =>
    (!filters.track || r.track === filters.track) &&
    (!filters.level || r.level === filters.level || r.level === "All");

  // Prefer sections that match every word; top up with any-word matches.
  const all: SearchResult[] = index.search(q, { ...SEARCH_OPTIONS, combineWith: "AND", filter });
  let results = all;
  if (all.length < limit) {
    const seen = new Set(all.map((r) => r.id));
    const any = index.search(q, { ...SEARCH_OPTIONS, combineWith: "OR", filter }).filter((r) => !seen.has(r.id));
    results = [...all, ...any];
  }
  // Practice-question sections repeat a lesson's key phrases, so they'd often outrank
  // the lesson's actual content. Rank them a bit lower (within each match group).
  const weight = (r: SearchResult) => (r.heading === "Practice questions" ? 0.6 : 1);
  const allIds = new Set(all.map((r) => r.id));
  results = results
    .map((r) => ({ r, s: r.score * weight(r), strict: allIds.has(r.id) }))
    .sort((a, b) => Number(b.strict) - Number(a.strict) || b.s - a.s)
    .map((x) => x.r);
  return results.slice(0, limit).map((r) => ({
    id: String(r.id),
    track: r.track,
    trackName: r.trackName,
    lessonTitle: r.lessonTitle,
    heading: r.heading,
    href: r.href,
    level: r.level,
    score: r.score,
    snippet: makeSnippet(String(r.text ?? ""), [...r.terms, ...r.queryTerms]),
  }));
}
