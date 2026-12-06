"use client";

import { useEffect, useState } from "react";

// Everything the user does is stored in localStorage only. No accounts, no server.

const COMPLETED_KEY = "prodsquad.completed.v2";
const ATTEMPTS_KEY = "prodsquad.attempts.v2";
const EVENT = "prodsquad:progress";

export type Attempt = {
  id: string;
  date: string; // ISO
  track: string; // practice track slug
  level: string;
  question: string;
  isFollowUp: boolean;
  average: number;
  scores: Record<string, number>;
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT));
}

export function getCompleted(): string[] {
  const v = read<unknown>(COMPLETED_KEY, []);
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

export function setLessonComplete(id: string, done: boolean) {
  const set = new Set(getCompleted());
  if (done) set.add(id);
  else set.delete(id);
  write(COMPLETED_KEY, [...set]);
}

export function getAttempts(): Attempt[] {
  const v = read<unknown>(ATTEMPTS_KEY, []);
  return Array.isArray(v) ? (v as Attempt[]) : [];
}

export function addAttempt(a: Omit<Attempt, "id" | "date">) {
  const attempt: Attempt = {
    ...a,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString(),
  };
  write(ATTEMPTS_KEY, [attempt, ...getAttempts()].slice(0, 300));
}

export function clearAllProgress() {
  window.localStorage.removeItem(COMPLETED_KEY);
  window.localStorage.removeItem(ATTEMPTS_KEY);
  window.dispatchEvent(new Event(EVENT));
}

/** Reactive view of progress. `ready` is false during SSR / first render to avoid hydration mismatches. */
export function useProgress() {
  const [state, setState] = useState<{ ready: boolean; completed: Set<string>; attempts: Attempt[] }>({
    ready: false,
    completed: new Set(),
    attempts: [],
  });

  useEffect(() => {
    const sync = () => setState({ ready: true, completed: new Set(getCompleted()), attempts: getAttempts() });
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync); // other tabs
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return state;
}
