"use client";

import Link from "next/link";
import { TRACKS, lessonId } from "@/lib/catalog";
import { useProgress } from "@/lib/progress";

function Tick({ done }: { done: boolean }) {
  return (
    <span
      aria-label={done ? "Completed" : "Not completed"}
      className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border text-[10px] ${
        done ? "border-gold bg-gold text-navy" : "border-navy/25"
      }`}
    >
      {done ? "✓" : ""}
    </span>
  );
}

function SidebarList({ currentTrack, currentLesson }: { currentTrack?: string; currentLesson?: string }) {
  const { completed } = useProgress();
  return (
    <nav aria-label="Tracks and lessons" className="space-y-1 text-sm">
      {TRACKS.map((t) => {
        const done = t.lessons.filter((l) => completed.has(lessonId(t.slug, l.slug))).length;
        return (
          <details key={t.slug} open={t.slug === currentTrack} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-2 py-1.5 font-semibold hover:bg-navy/5">
              <span>
                {t.name}
              </span>
              <span className="text-xs font-normal text-navy/50">
                {done}/{t.lessons.length}
              </span>
            </summary>
            <ul className="mb-2 ml-2 mt-1 space-y-0.5 border-l border-navy/10 pl-2">
              {t.lessons.map((l) => {
                const active = t.slug === currentTrack && l.slug === currentLesson;
                return (
                  <li key={l.slug}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex gap-2 rounded-md px-2 py-1 leading-snug transition ${
                        active ? "bg-navy text-cream" : "text-navy/75 hover:bg-navy/5 hover:text-navy"
                      }`}
                    >
                      <Tick done={completed.has(lessonId(t.slug, l.slug))} />
                      <span>{l.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        );
      })}
      <Link href="/glossary" className="mt-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold hover:bg-navy/5">
        Tech Glossary
      </Link>
    </nav>
  );
}

export default function LessonSidebar(props: { currentTrack?: string; currentLesson?: string }) {
  return (
    <>
      {/* Mobile: collapsed behind a toggle */}
      <details className="card p-3 lg:hidden">
        <summary className="cursor-pointer font-semibold">Browse all lessons</summary>
        <div className="mt-3">
          <SidebarList {...props} />
        </div>
      </details>
      {/* Desktop: sticky sidebar */}
      <div className="sticky top-[104px] hidden max-h-[calc(100vh-7.5rem)] overflow-y-auto pr-2 lg:block">
        <SidebarList {...props} />
      </div>
    </>
  );
}
