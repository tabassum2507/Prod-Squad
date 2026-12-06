// Full lesson content (HTML, TOC, practice questions). Server components only:
// importing this from a client component would ship every lesson to the browser.
import "server-only";
import lessonsJson from "@/generated/lessons.json";
import type { Level } from "./catalog";

export type Lesson = {
  track: string;
  trackName: string;
  slug: string;
  href: string;
  title: string;
  order: number;
  level: Level;
  tags: string[];
  readTime: number;
  summary: string;
  wordCount: number;
  toc: { id: string; text: string }[];
  practiceQuestions: string[];
  html: string;
  hasDiagrams?: boolean;
};

export const LESSONS = lessonsJson as Lesson[];

export function getLesson(track: string, slug: string) {
  const index = LESSONS.findIndex((l) => l.track === track && l.slug === slug);
  if (index === -1) return null;
  return { lesson: LESSONS[index], prev: LESSONS[index - 1] ?? null, next: LESSONS[index + 1] ?? null };
}
