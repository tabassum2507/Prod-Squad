// Lightweight track/lesson metadata (no lesson bodies). Safe to import from client components.
import catalogJson from "@/generated/catalog.json";

export type Level = "APM" | "PM" | "AI PM" | "All";
export const ROLE_LEVELS = ["APM", "PM", "AI PM"] as const;
export type RoleLevel = (typeof ROLE_LEVELS)[number];

export type LessonMeta = {
  slug: string;
  href: string;
  title: string;
  level: Level;
  readTime: number;
  summary: string;
  tags: string[];
};

export type Track = {
  slug: string;
  name: string;
  description: string;
  lessons: LessonMeta[];
};

export const TRACKS = catalogJson as Track[];

export function getTrack(slug: string): Track | undefined {
  return TRACKS.find((t) => t.slug === slug);
}

/** Stable id used for progress tracking: "track/lesson". */
export const lessonId = (track: string, slug: string) => `${track}/${slug}`;

export const TOTAL_LESSONS = TRACKS.reduce((n, t) => n + t.lessons.length, 0);

/** Tracks you can take a mock interview in ("Start Here" questions are behavioral in style). */
export const PRACTICE_TRACKS = ["product-sense", "discovery", "analytics", "strategy", "execution", "behavioral", "ai-pm", "technical"] as const;
export type PracticeTrack = (typeof PRACTICE_TRACKS)[number];

export function practiceTrackFor(trackSlug: string): PracticeTrack {
  return (PRACTICE_TRACKS as readonly string[]).includes(trackSlug) ? (trackSlug as PracticeTrack) : "behavioral";
}

export function practiceHref(trackSlug: string, question?: string) {
  const params = new URLSearchParams({ track: practiceTrackFor(trackSlug) });
  if (question) params.set("q", question);
  return `/practice?${params}`;
}

/** Find a lesson by its "track/slug" id. */
export function findLesson(id: string): (LessonMeta & { track: Track }) | undefined {
  const [trackSlug, slug] = id.split("/");
  const track = getTrack(trackSlug);
  const lesson = track?.lessons.find((l) => l.slug === slug);
  return track && lesson ? { ...lesson, track } : undefined;
}
