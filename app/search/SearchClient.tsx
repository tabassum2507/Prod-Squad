"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Highlight from "@/components/Highlight";
import { ROLE_LEVELS, TRACKS } from "@/lib/catalog";
import { loadSearchIndex, runSearch } from "@/lib/search";

export default function SearchClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [track, setTrack] = useState(params.get("track") ?? "");
  const [level, setLevel] = useState(params.get("level") ?? "");
  const [index, setIndex] = useState<Awaited<ReturnType<typeof loadSearchIndex>> | null>(null);
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadSearchIndex().then(setIndex, () => setError(true));
    inputRef.current?.focus();
  }, []);

  // Keep the URL shareable without adding a history entry per keystroke.
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams();
      if (query.trim()) next.set("q", query.trim());
      if (track) next.set("track", track);
      if (level) next.set("level", level);
      const qs = next.toString();
      router.replace(qs ? `/search?${qs}` : "/search", { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [query, track, level, router]);

  const hits = useMemo(
    () => (index ? runSearch(index, query, { track: track || undefined, level: level || undefined, limit: 40 }) : []),
    [index, query, track, level]
  );
  const trimmed = query.trim();

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="search-q" className="sr-only">Search</label>
        <input
          id="search-q"
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try: diagnosing a metric drop, RAG, OKRs…"
          className="h-12 flex-1 rounded-lg border-2 border-navy/15 bg-white px-4 text-lg outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
        <label htmlFor="search-track" className="sr-only">Track</label>
        <select
          id="search-track"
          value={track}
          onChange={(e) => setTrack(e.target.value)}
          className="h-12 rounded-lg border-2 border-navy/15 bg-white px-3"
        >
          <option value="">All tracks</option>
          {TRACKS.map((t) => (
            <option key={t.slug} value={t.slug}>{t.name}</option>
          ))}
        </select>
        <label htmlFor="search-level" className="sr-only">Role level</label>
        <select
          id="search-level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="h-12 rounded-lg border-2 border-navy/15 bg-white px-3"
        >
          <option value="">All levels</option>
          {ROLE_LEVELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <div className="mt-6" aria-live="polite">
        {error && <p className="text-red-700">Search couldn&apos;t load. Refresh to try again.</p>}
        {!index && !error && <p className="text-navy/60">Loading the playbook index…</p>}
        {index && trimmed.length < 2 && <p className="text-navy/60">Type at least two characters to search all {TRACKS.reduce((n, t) => n + t.lessons.length, 0)} lessons.</p>}

        {index && trimmed.length >= 2 && (
          <p className="text-sm text-navy/60">
            {hits.length} {hits.length === 1 ? "result" : "results"}
            {hits.length === 40 ? " (showing the top 40)" : ""}
          </p>
        )}

        {hits.length > 0 && (
          <ul className="mt-3 space-y-3">
            {hits.map((h) => (
              <li key={h.id}>
                <Link href={h.href} className="block card p-5 transition hover:border-gold">
                  <span className="eyebrow">
                    {h.trackName} · {h.heading}
                  </span>
                  <span className="mt-1 block font-serif text-lg font-semibold">{h.lessonTitle}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-navy/75">
                    <Highlight parts={h.snippet} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {index && trimmed.length >= 2 && hits.length === 0 && (
          <div className="mt-4 rounded-2xl border border-dashed border-navy/25 bg-paper p-8 text-center">
            <p className="font-serif text-xl">No lessons match &ldquo;{trimmed}&rdquo;{track || level ? " with these filters" : ""}.</p>
            <Link
              href={`/ask?q=${encodeURIComponent(trimmed)}`}
              className="btn btn-primary mt-4"
            >
              Ask the Squad instead →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
