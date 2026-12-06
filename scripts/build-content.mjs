// Build step: turns /content/<track>/<lesson>.md into JSON the app imports.
// Runs automatically before `next dev` and `next build` (see package.json).
//
// Outputs:
//   generated/lessons.json   full lessons (HTML, TOC, practice questions) for server pages
//   generated/catalog.json   lightweight track/lesson metadata, safe to import in client code
//   generated/chunks.json    lessons split by heading, used to ground Ask the Squad
//   generated/glossary.json  tech glossary terms (also indexed for search and chat)
//   public/search-index.json serialized MiniSearch index for the search palette and /search page
//
// Lessons can include ```mermaid diagrams (rendered in the browser), and the first
// mention of each glossary term in a lesson is linked to /glossary.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import MiniSearch from "minisearch";
import { SEARCH_FIELDS, STORE_FIELDS, slugify } from "../lib/searchConfig.mjs";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");
const OUT = path.join(ROOT, "generated");
const LEVELS = ["APM", "PM", "AI PM", "All"];
const PRACTICE_HEADING = "practice questions";

const tracks = JSON.parse(fs.readFileSync(path.join(CONTENT, "tracks.json"), "utf8"));
const errors = [];
const warnings = [];

const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// ---- Glossary ---------------------------------------------------------------
const glossaryPath = path.join(CONTENT, "glossary.json");
const glossary = fs.existsSync(glossaryPath)
  ? JSON.parse(fs.readFileSync(glossaryPath, "utf8")).map((g) => ({ ...g, slug: slugify(g.term) }))
  : [];
{
  const seen = new Set();
  for (const g of glossary) {
    if (!g.term || !g.definition) errors.push(`content/glossary.json: entry missing term or definition: ${JSON.stringify(g)}`);
    if (seen.has(g.slug)) errors.push(`content/glossary.json: duplicate term "${g.term}"`);
    seen.add(g.slug);
  }
}
// Phrases that link to each term: the term itself plus explicit aliases, longest first
// so "load balancer" wins over shorter overlapping phrases.
// Generic words ("client", "index") opt out with autolink: false; acronyms are
// caseSensitive so "REST" doesn't link the word "rest". "Tokens (LLM)" style terms
// link via their aliases only.
const glossaryMatchers = glossary
  .filter((g) => g.autolink !== false)
  .flatMap((g) => [...(/\(.*\)$/.test(g.term) ? [] : [g.term]), ...(g.aliases ?? [])].map((phrase) => ({ phrase, g })))
  .filter((m) => m.phrase.length > 1)
  .sort((a, b) => b.phrase.length - a.phrase.length);
const glossaryUsage = new Map(); // term slug → lessons that link to it
const glossaryRegex = glossaryMatchers.length
  ? new RegExp(`(?<![\\w/#-])(${glossaryMatchers.map((m) => escapeRegExp(m.phrase)).join("|")})(?![\\w-])`, "gi")
  : null;
const matcherFor = (found) =>
  glossaryMatchers.find((m) => (m.g.caseSensitive ? m.phrase === found : m.phrase.toLowerCase() === found.toLowerCase()));

function plainText(md) {
  return md
    .replace(/```mermaid[\s\S]*?```/g, " ") // diagrams aren't prose
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/```\w*/g, ""))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/^[\s:-]+$/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderLesson(body) {
  const used = new Map();
  const uniqueId = (text) => {
    const base = slugify(text) || "section";
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
  const headings = [];
  const linkedTerms = new Set(); // glossary links: first mention per lesson only
  let noLinkDepth = 0; // never add glossary links inside headings or existing links
  const withoutLinks = (fn) => {
    noLinkDepth++;
    try {
      return fn();
    } finally {
      noLinkDepth--;
    }
  };
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = uniqueId(text);
        const inner = withoutLinks(() => this.parser.parseInline(tokens));
        headings.push({ depth, raw: text, id, text: inner.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = withoutLinks(() => this.parser.parseInline(tokens));
        return `<a href="${escapeHtml(href)}"${title ? ` title="${escapeHtml(title)}"` : ""}>${inner}</a>`;
      },
      code({ text, lang }) {
        if (lang === "mermaid") {
          // Rendered to SVG in the browser by components/MermaidDiagrams.tsx; the
          // source stays readable as a fallback if JavaScript is off.
          return `<figure class="diagram not-prose"><div class="diagram-scroll"><pre class="mermaid">${escapeHtml(text)}</pre></div></figure>\n`;
        }
        return false; // default rendering for other code blocks
      },
      text(token) {
        if ("tokens" in token && token.tokens) return this.parser.parseInline(token.tokens);
        const safe = token.escaped ? token.text : escapeHtml(token.text);
        if (!glossaryRegex || noLinkDepth > 0) return safe;
        return safe.replace(glossaryRegex, (found) => {
          const m = matcherFor(found);
          if (!m || linkedTerms.has(m.g.slug)) return found;
          linkedTerms.add(m.g.slug);
          return `<a href="/glossary#${m.g.slug}" class="glossary-term" title="${escapeHtml(m.g.definition)}">${found}</a>`;
        });
      },
    },
  });

  // Split into sections on "## " headings (outside code fences).
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const sections = [{ heading: null, lines: [] }];
  let inFence = false;
  for (const line of lines) {
    if (line.startsWith("```")) inFence = !inFence;
    const m = !inFence && line.match(/^##\s+(.+?)\s*$/);
    if (m) sections.push({ heading: m[1], lines: [] });
    else sections[sections.length - 1].lines.push(line);
  }

  let practiceQuestions = [];
  const kept = [];
  for (const s of sections) {
    if (s.heading && s.heading.toLowerCase() === PRACTICE_HEADING) {
      practiceQuestions = s.lines
        .map((l) => l.match(/^\s*\d+\.\s+(.+)$/)?.[1]?.trim())
        .filter(Boolean)
        .map((q) => q.replace(/^"|"$/g, ""));
      continue; // rendered by the app as "Practice this" cards
    }
    kept.push(s);
  }

  const markdown = kept
    .map((s) => (s.heading ? `## ${s.heading}\n${s.lines.join("\n")}` : s.lines.join("\n")))
    .join("\n");
  const html = marked.parse(markdown, { async: false });

  // The renderer recorded every heading with the id it used: h2s become the TOC
  // and the anchors search results / chat sources link to.
  const h2s = headings.filter((h) => h.depth === 2);
  const toc = h2s.map(({ id, text }) => ({ id, text }));
  const sectionAnchors = new Map(h2s.map((h) => [h.raw, h.id]));

  return { html, toc, sections, sectionAnchors, practiceQuestions, linkedTerms };
}

const lessons = [];
const chunks = [];

for (const [trackIndex, track] of tracks.entries()) {
  const dir = path.join(CONTENT, track.slug);
  if (!fs.existsSync(dir)) {
    errors.push(`Missing folder content/${track.slug}`);
    continue;
  }
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const rel = `content/${track.slug}/${file}`;
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    const slug = file.replace(/^\d+-/, "").replace(/\.md$/, "");

    for (const key of ["title", "track", "order", "level", "tags", "readTime", "summary"]) {
      if (data[key] === undefined) errors.push(`${rel}: missing frontmatter "${key}"`);
    }
    if (data.track && data.track !== track.slug) errors.push(`${rel}: track "${data.track}" != folder "${track.slug}"`);
    if (data.level && !LEVELS.includes(data.level)) errors.push(`${rel}: level must be one of ${LEVELS.join(", ")}`);

    const { html, toc, sections, sectionAnchors, practiceQuestions, linkedTerms } = renderLesson(content);
    const wordCount = plainText(content).split(" ").filter(Boolean).length;
    if (practiceQuestions.length !== 3) warnings.push(`${rel}: expected 3 practice questions, found ${practiceQuestions.length}`);
    if (wordCount < 700 || wordCount > 1000) warnings.push(`${rel}: ${wordCount} words (target 700–1000)`);

    const tags = Array.isArray(data.tags) ? data.tags.map(String) : String(data.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);
    const lesson = {
      track: track.slug,
      trackName: track.name,
      trackIndex,
      slug,
      href: `/learn/${track.slug}/${slug}`,
      title: String(data.title),
      order: Number(data.order),
      level: data.level,
      tags,
      readTime: Number(data.readTime) || Math.max(1, Math.round(wordCount / 220)),
      summary: String(data.summary ?? ""),
      wordCount,
      toc,
      practiceQuestions,
      html,
    };
    lesson.hasDiagrams = /```mermaid/.test(content);
    lessons.push(lesson);
    for (const slug of linkedTerms) {
      if (!glossaryUsage.has(slug)) glossaryUsage.set(slug, []);
      glossaryUsage.get(slug).push({ title: lesson.title, href: lesson.href, track: track.slug });
    }

    // Chunks: one per "## " section (intro included). Practice questions are searchable too.
    for (const s of sections) {
      const text = plainText(s.lines.join("\n"));
      if (!text) continue;
      const isPractice = s.heading?.toLowerCase() === PRACTICE_HEADING;
      const anchor = s.heading ? (isPractice ? "practice" : sectionAnchors.get(s.heading)) : "";
      chunks.push({
        id: `${track.slug}/${slug}#${anchor || "intro"}`,
        track: track.slug,
        trackName: track.name,
        lesson: slug,
        lessonTitle: lesson.title,
        heading: s.heading ?? "Overview",
        href: anchor ? `${lesson.href}#${anchor}` : lesson.href,
        level: lesson.level,
        tags: tags.join(" "),
        text,
      });
    }
  }
}

lessons.sort((a, b) => a.trackIndex - b.trackIndex || a.order - b.order);

if (errors.length) {
  console.error("\n✖ Content errors:\n  " + errors.join("\n  "));
  process.exit(1);
}
if (warnings.length) console.warn("⚠ Content warnings:\n  " + warnings.join("\n  "));

const catalog = tracks.map((t) => ({
  ...t,
  lessons: lessons
    .filter((l) => l.track === t.slug)
    .map(({ slug, href, title, level, readTime, summary, tags }) => ({ slug, href, title, level, readTime, summary, tags })),
}));

// Glossary terms are searchable and can ground chat answers too.
for (const g of glossary) {
  chunks.push({
    id: `glossary#${g.slug}`,
    track: "glossary",
    trackName: "Tech Glossary",
    lesson: g.slug,
    lessonTitle: g.term,
    heading: "Definition",
    href: `/glossary#${g.slug}`,
    level: "All",
    tags: (g.aliases ?? []).join(" "),
    text: g.definition,
  });
}

const search = new MiniSearch({ fields: SEARCH_FIELDS, storeFields: STORE_FIELDS });
search.addAll(chunks);

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(ROOT, "public"), { recursive: true });
fs.writeFileSync(path.join(OUT, "lessons.json"), JSON.stringify(lessons));
fs.writeFileSync(path.join(OUT, "catalog.json"), JSON.stringify(catalog));
fs.writeFileSync(path.join(OUT, "chunks.json"), JSON.stringify(chunks));
fs.writeFileSync(
  path.join(OUT, "glossary.json"),
  JSON.stringify(
    [...glossary]
      .sort((a, b) => a.term.localeCompare(b.term))
      .map(({ term, slug, definition }) => ({ term, slug, definition, lessons: glossaryUsage.get(slug) ?? [] }))
  )
);
fs.writeFileSync(path.join(ROOT, "public", "search-index.json"), JSON.stringify(search));

const words = lessons.reduce((s, l) => s + l.wordCount, 0);
const diagrams = lessons.reduce((n, l) => n + (l.html.match(/class="mermaid"/g) ?? []).length, 0);
console.log(`✓ Content built: ${tracks.length} tracks, ${lessons.length} lessons, ${chunks.length} chunks, ${glossary.length} glossary terms, ${diagrams} diagrams, ${words.toLocaleString()} words`);
