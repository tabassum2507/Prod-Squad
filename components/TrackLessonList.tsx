"use client";

import Link from "next/link";
import { getTrack, lessonId } from "@/lib/catalog";
import { useProgress } from "@/lib/progress";

export default function TrackLessonList({ trackSlug }: { trackSlug: string }) {
  const track = getTrack(trackSlug);
  const { completed } = useProgress();
  if (!track) return null;
  return (
    <ol className="mt-8 space-y-3">
      {track.lessons.map((l, i) => {
        const done = completed.has(lessonId(track.slug, l.slug));
        return (
          <li key={l.slug}>
            <Link
              href={l.href}
              className="group flex gap-4 card p-5 transition hover:border-gold"
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-serif font-semibold ${
                  done ? "bg-gold text-navy" : "bg-navy/5 text-navy/70"
                }`}
                aria-label={done ? "Completed" : `Lesson ${i + 1}`}
              >
                {done ? "✓" : i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug group-hover:underline group-hover:decoration-gold group-hover:underline-offset-4">
                  {l.title}
                </span>
                <span className="mt-1 block text-sm text-navy/70">{l.summary}</span>
                <span className="mt-2 flex flex-wrap gap-2 text-xs text-navy/55">
                  <span>{l.readTime} min read</span>
                  <span>·</span>
                  <span>{l.level === "All" ? "All levels" : l.level}</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
