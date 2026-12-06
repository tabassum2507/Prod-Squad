// Shared by the build script (which serializes the index) and the app (which loads it).
// MiniSearch.loadJSON needs the exact same fields/storeFields used at build time.
export const SEARCH_FIELDS = ["lessonTitle", "heading", "tags", "text"];
export const STORE_FIELDS = ["track", "trackName", "lesson", "lessonTitle", "heading", "href", "level", "text"];
export const SEARCH_OPTIONS = {
  boost: { lessonTitle: 3, heading: 2, tags: 2 },
  // Prefix-match only the word being typed, and only allow typos in longer words,
  // so "north star" doesn't also match "start".
  prefix: (_term, i, terms) => i === terms.length - 1,
  fuzzy: (term) => (term.length > 4 ? 0.2 : false),
};

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
