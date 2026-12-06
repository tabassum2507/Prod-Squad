"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Highlight from "./Highlight";
import { loadSearchIndex, runSearch, type SearchHit } from "@/lib/search";

export const OPEN_SEARCH_EVENT = "prodsquad:open-search";

/** Open the palette from anywhere (optionally pre-filled). */
export function openSearch(query = "") {
  window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT, { detail: { query } }));
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const indexRef = useRef<Awaited<ReturnType<typeof loadSearchIndex>> | null>(null);

  const ensureIndex = useCallback(async () => {
    if (indexRef.current) return indexRef.current;
    setStatus("loading");
    try {
      indexRef.current = await loadSearchIndex();
      setStatus("ready");
      return indexRef.current;
    } catch {
      setStatus("error");
      return null;
    }
  }, []);

  // Keyboard shortcut + open event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = (e: Event) => {
      const q = (e as CustomEvent<{ query?: string }>).detail?.query ?? "";
      setQuery(q);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    ensureIndex();
    // Focus immediately (no delay, so fast typists don't lose keystrokes) and select
    // any previous query, so typing starts a fresh search.
    inputRef.current?.focus();
    inputRef.current?.select();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, ensureIndex]);

  // Run the search as the user types.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const index = await ensureIndex();
      if (!index || cancelled) return;
      setHits(runSearch(index, query, { limit: 8 }));
      setActive(0);
    })();
    return () => {
      cancelled = true;
    };
  }, [query, open, ensureIndex, status]);

  const close = () => setOpen(false);
  const go = (href: string) => {
    close();
    router.push(href);
  };

  if (!open) return null;

  const trimmed = query.trim();
  const askHref = `/ask?q=${encodeURIComponent(trimmed)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-navy/50 p-4 pt-[10vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
      role="dialog"
      aria-modal="true"
      aria-label="Search the playbook"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-paper shadow-2xl">
        <div className="flex items-center gap-3 border-b border-navy/10 px-4">
          <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-navy/50" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="9" r="6" /><path d="m14 14 4 4" strokeLinecap="round" /></svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
              else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, Math.max(hits.length - 1, 0)));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && trimmed) {
                e.preventDefault();
                go(hits[active]?.href ?? askHref);
              }
            }}
            placeholder="Search lessons, frameworks, questions…"
            className="h-14 flex-1 bg-transparent text-lg outline-none placeholder:text-navy/40"
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls="palette-results"
            aria-activedescendant={hits[active] ? `hit-${active}` : undefined}
          />
          <kbd className="hidden rounded border border-navy/20 px-1.5 py-0.5 text-xs text-navy/50 sm:block">Esc</kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {status === "loading" && <p className="p-5 text-sm text-navy/60">Loading the playbook index…</p>}
          {status === "error" && <p className="p-5 text-sm text-red-700">Search couldn&apos;t load. Check your connection and try again.</p>}

          {trimmed.length < 2 && status !== "loading" && (
            <p className="p-5 text-sm text-navy/60">
              Try &ldquo;north star&rdquo;, &ldquo;RICE&rdquo;, &ldquo;STAR method&rdquo;, &ldquo;evals&rdquo; or &ldquo;metric drop&rdquo;.
            </p>
          )}

          {hits.length > 0 && (
            <ul id="palette-results" role="listbox" className="p-2">
              {hits.map((h, i) => (
                <li key={h.id} id={`hit-${i}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    // Move, not enter: results appearing under a resting cursor shouldn't steal the selection.
                    onMouseMove={() => active !== i && setActive(i)}
                    onClick={() => go(h.href)}
                    className={`block w-full rounded-xl px-3 py-2.5 text-left ${i === active ? "bg-navy/5" : ""}`}
                  >
                    <span className="block text-xs font-semibold text-gold-dark">
                      {h.trackName} · {h.heading}
                    </span>
                    <span className="block font-semibold">{h.lessonTitle}</span>
                    <span className="mt-0.5 line-clamp-2 block text-sm text-navy/70">
                      <Highlight parts={h.snippet} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {trimmed.length >= 2 && status === "ready" && hits.length === 0 && (
            <div className="p-6 text-center">
              <p className="text-navy/70">No lessons match &ldquo;{trimmed}&rdquo;.</p>
              <button
                type="button"
                onClick={() => go(askHref)}
                className="btn btn-primary btn-sm mt-3"
              >
                Ask the Squad instead →
              </button>
            </div>
          )}
        </div>

        {trimmed.length >= 2 && hits.length > 0 && (
          <div className="flex items-center justify-between border-t border-navy/10 px-4 py-2.5 text-sm">
            <button type="button" onClick={() => go(`/search?q=${encodeURIComponent(trimmed)}`)} className="font-medium text-navy hover:text-gold-dark">
              See all results & filters →
            </button>
            <button type="button" onClick={() => go(askHref)} className="text-navy/60 hover:text-navy">
              Ask the Squad
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
