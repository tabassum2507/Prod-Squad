"use client";

import { setLessonComplete, useProgress } from "@/lib/progress";

export default function MarkComplete({ id }: { id: string }) {
  const { ready, completed } = useProgress();
  const done = completed.has(id);
  return (
    <button
      type="button"
      disabled={!ready}
      onClick={() => setLessonComplete(id, !done)}
      aria-pressed={done}
      className={`btn btn-sm ${done ? "btn-gold" : "btn-secondary"}`}
    >
      {done ? "✓ Completed. Nice work!" : "Mark as complete"}
    </button>
  );
}
