import { Suspense } from "react";
import PracticeClient from "./PracticeClient";

export const metadata = { title: "Mock Interview" };

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <p className="eyebrow">Mock Interview</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Your turn in the hot seat</h1>
      <p className="mt-3 max-w-2xl text-lg text-navy/75">
        Pick a track and level, choose a question (or let the AI surprise you), write your answer, and get a scorecard
        on that round&apos;s rubric: specific, honest, and on your side.
      </p>
      <Suspense fallback={<div className="mt-8 h-64 animate-pulse rounded-2xl bg-navy/5" />}>
        <PracticeClient />
      </Suspense>
    </div>
  );
}
