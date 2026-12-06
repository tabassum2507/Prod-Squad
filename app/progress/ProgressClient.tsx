"use client";

import Link from "next/link";
import ScoreChart, { type ScoreRow } from "@/components/ScoreChart";
import { PRACTICE_TRACKS, TOTAL_LESSONS, TRACKS, getTrack, lessonId, practiceHref } from "@/lib/catalog";
import { clearAllProgress, useProgress } from "@/lib/progress";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-navy/60">{label}</p>
      <p className="mt-1 font-serif text-3xl font-semibold">{value}</p>
    </div>
  );
}

export default function ProgressClient() {
  const { ready, completed, attempts } = useProgress();
  if (!ready) return <div className="mt-8 h-64 animate-pulse rounded-2xl bg-navy/5" />;

  const overall = attempts.length ? attempts.reduce((s, a) => s + a.average, 0) / attempts.length : null;

  const rows: ScoreRow[] = PRACTICE_TRACKS.map((t) => {
    const list = attempts.filter((a) => a.track === t);
    return {
      key: t,
      label: getTrack(t)?.name ?? t,
      avg: list.length ? list.reduce((s, a) => s + a.average, 0) / list.length : null,
      count: list.length,
    };
  });

  const lessonProgress = TRACKS.map((t) => ({
    track: t,
    done: t.lessons.filter((l) => completed.has(lessonId(t.slug, l.slug))).length,
  }));

  // Focus next: the two weakest practiced tracks; if fewer than two have scores,
  // fill with the practice tracks you've read the least of.
  const scored = rows.filter((r) => r.avg !== null).sort((a, b) => (a.avg ?? 0) - (b.avg ?? 0));
  const focus: { slug: string; reason: string }[] = scored.slice(0, 2).map((r) => ({
    slug: r.key,
    reason: `Average ${r.avg!.toFixed(1)}/5 across ${r.count} ${r.count === 1 ? "attempt" : "attempts"}`,
  }));
  if (focus.length < 2) {
    const leastRead = PRACTICE_TRACKS.filter((t) => !focus.some((f) => f.slug === t))
      .map((t) => {
        const lp = lessonProgress.find((p) => p.track.slug === t)!;
        return { slug: t, ratio: lp.done / lp.track.lessons.length, done: lp.done, total: lp.track.lessons.length };
      })
      .sort((a, b) => a.ratio - b.ratio);
    for (const t of leastRead.slice(0, 2 - focus.length)) {
      focus.push({ slug: t.slug, reason: `No mock attempts yet · ${t.done}/${t.total} lessons read` });
    }
  }

  return (
    <div className="mt-8 space-y-8">
      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Lessons completed" value={`${completed.size} / ${TOTAL_LESSONS}`} />
        <Stat label="Mock interviews graded" value={String(attempts.length)} />
        <Stat label="Average mock score" value={overall !== null ? `${overall.toFixed(1)} / 5` : "–"} />
      </section>

      <section className="card !border-2 !border-gold p-6 sm:p-8" aria-labelledby="focus-heading">
        <h2 id="focus-heading" className="text-2xl font-bold">Focus next</h2>
        <p className="mt-1 text-navy/70">
          {scored.length >= 2 ? "Your two lowest-scoring tracks. A little practice here goes a long way." : "Based on what you've read and practised so far."}
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {focus.map((f) => {
            const t = getTrack(f.slug)!;
            const next = t.lessons.filter((l) => !completed.has(lessonId(t.slug, l.slug))).slice(0, 2);
            const links = next.length ? next : t.lessons.slice(0, 2);
            return (
              <div key={f.slug} className="rounded-xl bg-cream p-5">
                <p className="font-serif text-xl font-bold">{t.name}</p>
                <p className="mt-0.5 text-sm text-navy/60">{f.reason}</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {links.map((l) => (
                    <li key={l.slug}>
                      <Link href={l.href} className="font-medium underline decoration-gold underline-offset-4 hover:text-gold-dark">
                        {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={practiceHref(t.slug)} className="btn btn-primary btn-sm mt-4">
                  Practice {t.name} →
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="card p-6" aria-labelledby="scores-heading">
          <h2 id="scores-heading" className="text-xl font-bold">Average mock score by track</h2>
          <div className="mt-5">
            {attempts.length ? (
              <ScoreChart rows={rows} />
            ) : (
              <p className="text-navy/60">
                No mock interviews yet.{" "}
                <Link href="/practice" className="font-medium underline decoration-gold underline-offset-4">Take your first one →</Link>
              </p>
            )}
          </div>
        </section>

        <section className="card p-6" aria-labelledby="lessons-heading">
          <h2 id="lessons-heading" className="text-xl font-bold">Lessons completed by track</h2>
          <ul className="mt-5 space-y-3">
            {lessonProgress.map(({ track, done }) => (
              <li key={track.slug}>
                <div className="flex justify-between text-sm">
                  <Link href={`/learn/${track.slug}`} className="font-medium hover:underline">{track.name}</Link>
                  <span className="tabular-nums text-navy/60">{done}/{track.lessons.length}</span>
                </div>
                <div
                  className="mt-1 h-2 overflow-hidden rounded-full bg-navy/10"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={track.lessons.length}
                  aria-valuenow={done}
                  aria-label={`${track.name} lessons completed`}
                >
                  <div className="h-full rounded-full" style={{ width: `${(done / track.lessons.length) * 100}%`, background: "#a9822f" }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="attempts-heading">
        <div className="flex items-center justify-between">
          <h2 id="attempts-heading" className="text-2xl font-bold">Mock attempts</h2>
          {(attempts.length > 0 || completed.size > 0) && (
            <button
              type="button"
              onClick={() => {
                if (confirm("Clear all your saved progress (lessons and mock attempts)? This can't be undone.")) clearAllProgress();
              }}
              className="text-sm font-medium text-navy/60 underline hover:text-red-700"
            >
              Reset progress
            </button>
          )}
        </div>
        {attempts.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-navy/25 bg-paper p-10 text-center">
            <p className="mt-3 font-serif text-xl">No attempts yet. Every PM starts somewhere.</p>
            <Link href="/practice" className="btn btn-primary btn-lg mt-5">
              Take your first mock interview →
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-navy/10 card">
            {attempts.map((a) => (
              <li key={a.id} className="flex items-start justify-between gap-4 p-4 sm:px-6">
                <div className="min-w-0">
                  <p className="eyebrow">
                    {getTrack(a.track)?.name ?? a.track} · {a.level}
                    {a.isFollowUp ? " · Follow-up" : ""}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm">{a.question}</p>
                  <p className="mt-1 text-xs text-navy/50">
                    {new Date(a.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-navy px-3 py-1 font-serif text-lg font-semibold text-gold" aria-label={`Average ${a.average.toFixed(1)} out of 5`}>
                  {a.average.toFixed(1)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
