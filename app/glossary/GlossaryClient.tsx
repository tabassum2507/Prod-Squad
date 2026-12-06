"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { GlossaryTerm } from "@/lib/glossary";

const letterOf = (term: string) => (/^[a-z]/i.test(term) ? term[0].toUpperCase() : "#");

export default function GlossaryClient({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");
  const [target, setTarget] = useState<string | null>(null);

  // Highlight the term you arrived at from a lesson link (#slug).
  useEffect(() => {
    const sync = () => setTarget(decodeURIComponent(window.location.hash.slice(1)) || null);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return terms;
    return terms.filter((t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q));
  }, [terms, query]);

  const groups = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const t of filtered) {
      const l = letterOf(t.term);
      if (!map.has(l)) map.set(l, []);
      map.get(l)!.push(t);
    }
    return [...map.entries()];
  }, [filtered]);

  const allLetters = useMemo(() => [...new Set(terms.map((t) => letterOf(t.term)))], [terms]);

  return (
    <div className="mt-8">
      <div className="sticky top-[113px] z-10 lg:top-[86px] -mx-5 bg-cream/95 px-5 py-3 backdrop-blur">
        <label htmlFor="glossary-q" className="sr-only">Filter terms</label>
        <input
          id="glossary-q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter terms: cache, latency, embeddings…"
          className="h-12 w-full rounded-lg border-2 border-navy/15 bg-white px-4 text-lg outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
        {!query && (
          <nav aria-label="Jump to letter" className="mt-2 flex flex-wrap gap-1 text-sm">
            {allLetters.map((l) => (
              <a key={l} href={`#letter-${l}`} className="rounded px-1.5 py-0.5 font-semibold text-navy/60 hover:bg-navy/5 hover:text-navy">
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>

      <p className="mt-2 text-sm text-navy/60" aria-live="polite">
        {query ? `${filtered.length} of ${terms.length} terms` : `${terms.length} terms`}
      </p>

      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-navy/25 bg-paper p-8 text-center">
          <p className="font-serif text-xl">No terms match &ldquo;{query}&rdquo;.</p>
          <Link
            href={`/ask?q=${encodeURIComponent(`Explain "${query.trim()}" like I'm a PM`)}`}
            className="btn btn-primary mt-4"
          >
            Ask the Squad instead →
          </Link>
        </div>
      )}

      {groups.map(([letter, items]) => (
        <section key={letter} id={`letter-${letter}`} className="mt-6 scroll-mt-[260px] lg:scroll-mt-[210px]">
          <h2 className="font-serif text-2xl font-bold text-gold-dark">{letter}</h2>
          <dl className="mt-2 divide-y divide-navy/10 card">
            {items.map((t) => (
              <div
                key={t.slug}
                id={t.slug}
                className={`scroll-mt-[260px] lg:scroll-mt-[210px] p-4 transition-colors sm:px-6 ${target === t.slug ? "bg-gold/15" : ""}`}
              >
                <dt className="font-semibold">{t.term}</dt>
                <dd className="mt-1 text-navy/80">{t.definition}</dd>
                {t.lessons.length > 0 && (
                  <dd className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-navy/50">Appears in:</span>
                    {t.lessons.slice(0, 3).map((l) => (
                      <Link key={l.href} href={l.href} className="rounded-full border border-navy/15 px-2 py-0.5 text-navy/70 hover:border-gold hover:text-navy">
                        {l.title.split(":")[0]}
                      </Link>
                    ))}
                    {t.lessons.length > 3 && <span className="text-navy/50">+{t.lessons.length - 3} more</span>}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
