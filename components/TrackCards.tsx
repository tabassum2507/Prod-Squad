"use client";

import Link from "next/link";
import { TRACKS, lessonId } from "@/lib/catalog";
import { useProgress } from "@/lib/progress";
import TrackIcon from "./TrackIcon";

// Track cards in the style of the portfolio's project cards: a navy banner with a
// gold-framed icon, a two-sided gold label row, serif title, a highlight strip and a button.

export default function TrackCards() {
  const { ready, completed } = useProgress();
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {TRACKS.map((t, i) => {
        const done = t.lessons.filter((l) => completed.has(lessonId(t.slug, l.slug))).length;
        const total = t.lessons.length;
        const pct = total ? (done / total) * 100 : 0;
        const status = !ready ? " " : done === 0 ? "Not started yet" : done === total ? "Track complete" : `${done} of ${total} lessons done`;
        return (
          <li key={t.slug} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
            <div
              className="relative grid h-32 place-items-center bg-navy"
              style={{
                backgroundImage:
                  "linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              <span className="grid h-16 w-16 place-items-center rounded-xl border-2 border-gold bg-navy text-gold shadow-lg">
                <TrackIcon track={t.slug} className="h-8 w-8" />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Track {String(i + 1).padStart(2, "0")}</span>
                <span className="eyebrow">{total} lessons</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold leading-snug">{t.name}</h3>
              <p className="mt-2 flex-1 text-navy/65">{t.description}</p>
              <div className="highlight mt-5 text-sm">
                <span>{status}</span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/80">
                  <span className="block h-full rounded-full bg-gold-dark transition-all" style={{ width: `${pct}%` }} />
                </span>
              </div>
              <Link href={`/learn/${t.slug}`} className="btn btn-primary btn-sm mt-5 self-start">
                {done > 0 && done < total ? "Continue" : "View"} →
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
