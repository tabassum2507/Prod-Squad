import { Suspense } from "react";
import AskClient from "./AskClient";

export const metadata = { title: "Ask the Squad" };

export default function AskPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <p className="eyebrow">Ask the Squad</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Ask anything</h1>
      <p className="mt-3 text-lg text-navy/75">
        Questions about PM interviews, answered from the Prod Squad playbook first, with links to the lessons used.
      </p>
      <Suspense fallback={<div className="mt-8 h-64 animate-pulse rounded-2xl bg-navy/5" />}>
        <AskClient />
      </Suspense>
    </div>
  );
}
