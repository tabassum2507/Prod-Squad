import "server-only";
import MiniSearch, { type SearchResult } from "minisearch";
import chunksJson from "@/generated/chunks.json";
import { SEARCH_FIELDS, SEARCH_OPTIONS, STORE_FIELDS } from "./searchConfig.mjs";

// "Grounded" retrieval without a vector database: every lesson is split into
// chunks by heading at build time; for each question we score chunks by keyword
// relevance with MiniSearch and send the best few to Gemini as context.

export type Chunk = {
  id: string;
  track: string;
  trackName: string;
  lesson: string;
  lessonTitle: string;
  heading: string;
  href: string;
  level: string;
  tags: string;
  text: string;
};

const CHUNKS = chunksJson as Chunk[];
const byId = new Map(CHUNKS.map((c) => [c.id, c]));
// Practice-question sections are great for search but add little as chat context.
const isPractice = (c: Chunk) => c.heading.toLowerCase() === "practice questions";

let index: MiniSearch | null = null;
function getIndex() {
  if (!index) {
    index = new MiniSearch({ fields: SEARCH_FIELDS, storeFields: STORE_FIELDS });
    index.addAll(CHUNKS);
  }
  return index;
}

const search = (q: string, filter?: (r: SearchResult) => boolean) =>
  getIndex()
    .search(q, { ...SEARCH_OPTIONS, combineWith: "OR", filter })
    .map((r) => byId.get(String(r.id)))
    .filter((c): c is Chunk => Boolean(c) && !isPractice(c as Chunk));

/**
 * Pick the top `k` chunks for a question. If the user is asking about a specific
 * lesson, up to 2 chunks come from that lesson first. At most 2 chunks per lesson,
 * so answers can draw on several lessons.
 */
export function retrieve(query: string, opts: { lessonId?: string; k?: number } = {}): Chunk[] {
  const k = opts.k ?? 5;
  const picked: Chunk[] = [];
  const perLesson = new Map<string, number>();
  const add = (c: Chunk) => {
    const key = `${c.track}/${c.lesson}`;
    // Glossary entries are one-liners: at most one, so lessons supply most of the context.
    const glossaryFull = c.track === "glossary" && picked.some((p) => p.track === "glossary");
    if (picked.length >= k || glossaryFull || picked.some((p) => p.id === c.id) || (perLesson.get(key) ?? 0) >= 2) return;
    picked.push(c);
    perLesson.set(key, (perLesson.get(key) ?? 0) + 1);
  };

  if (opts.lessonId) {
    const [track, lesson] = opts.lessonId.split("/");
    const inLesson = (c: { track: string; lesson: string }) => c.track === track && c.lesson === lesson;
    const matches = search(query, (r) => inLesson(r as unknown as Chunk));
    const fallback = CHUNKS.filter((c) => inLesson(c) && !isPractice(c) && /framework|overview/i.test(c.heading));
    [...matches, ...fallback].forEach(add);
  }
  search(query).forEach(add);
  return picked;
}

export function lessonTitleFor(lessonId: string): string | null {
  const [track, lesson] = lessonId.split("/");
  return CHUNKS.find((c) => c.track === track && c.lesson === lesson)?.lessonTitle ?? null;
}
