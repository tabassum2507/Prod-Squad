"use client";

import { useState } from "react";

export type ScoreRow = { key: string; label: string; avg: number | null; count: number };

// Single-series horizontal bar chart (average score per track, 0–5).
// One hue (gold-dark, 3.5:1 vs the card surface), recessive grid, a reference
// line at the "pass" bar of 3, per-bar hover/focus tooltip, and a table view.

const TICKS = [0, 1, 2, 3, 4, 5];

export default function ScoreChart({ rows }: { rows: ScoreRow[] }) {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <figure>
      <div className="grid grid-cols-[minmax(7rem,9rem)_1fr] gap-x-3 text-sm sm:grid-cols-[10rem_1fr]">
        {/* Plot rows */}
        {rows.map((r) => {
          const pct = r.avg ? (r.avg / 5) * 100 : 0;
          const active = hover === r.key;
          return (
            <div key={r.key} className="contents">
              <div className="flex h-10 items-center truncate pr-1 text-navy/80" title={r.label}>{r.label}</div>
              <div className="relative h-10">
                {/* Recessive gridlines + pass bar */}
                {TICKS.map((t) => (
                  <span
                    key={t}
                    aria-hidden
                    className={`absolute inset-y-0 w-px ${t === 3 ? "border-l border-dashed border-navy/40 bg-transparent" : "bg-navy/10"}`}
                    style={{ left: `${(t / 5) * 100}%` }}
                  />
                ))}
                {r.avg !== null ? (
                  <button
                    type="button"
                    onMouseEnter={() => setHover(r.key)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(r.key)}
                    onBlur={() => setHover(null)}
                    aria-label={`${r.label}: average ${r.avg.toFixed(1)} out of 5 from ${r.count} ${r.count === 1 ? "attempt" : "attempts"}`}
                    // Hit target is the full row height; the visible bar is thinner.
                    className="absolute inset-y-0 left-0 flex items-center outline-none"
                    style={{ width: `max(${pct}%, 6px)` }}
                  >
                    <span
                      className={`block h-4 w-full rounded-r-[4px] transition-opacity ${active ? "opacity-100" : hover ? "opacity-60" : "opacity-100"}`}
                      style={{ background: "#a9822f" }}
                    />
                  </button>
                ) : (
                  <span className="absolute inset-y-0 left-2 flex items-center text-xs text-navy/45">Not tried yet</span>
                )}
                {active && r.avg !== null && (
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 z-10 whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-xs text-cream shadow-lg"
                    style={{ left: `min(${pct}%, calc(100% - 9rem))` }}
                  >
                    <strong className="font-semibold">{r.avg.toFixed(1)} / 5</strong> · {r.count} {r.count === 1 ? "attempt" : "attempts"}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* X axis */}
        <div />
        <div className="relative mt-1 h-5 text-xs text-navy/50" aria-hidden>
          {TICKS.map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / 5) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-navy/60">
        <span>Average score out of 5. Hover or tab to a bar for details.</span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-3 border-l border-dashed border-navy/60" /> 3 = solid, hire-able baseline
        </span>
      </figcaption>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-medium text-navy/70">View as table</summary>
        <table className="mt-2 w-full text-left">
          <thead>
            <tr className="border-b border-navy/15 text-navy/60">
              <th className="py-1.5 font-medium">Track</th>
              <th className="py-1.5 text-right font-medium">Average</th>
              <th className="py-1.5 text-right font-medium">Attempts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-navy/5">
                <td className="py-1.5">{r.label}</td>
                <td className="py-1.5 text-right tabular-nums">{r.avg !== null ? r.avg.toFixed(1) : "–"}</td>
                <td className="py-1.5 text-right tabular-nums">{r.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
