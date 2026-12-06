import Link from "next/link";
import TrackCards from "@/components/TrackCards";
import { TOTAL_LESSONS, TRACKS } from "@/lib/catalog";

export const metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      <p className="eyebrow">The Playbook</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Learn by track</h1>
      <p className="mt-3 max-w-2xl text-lg text-navy/75">
        {TOTAL_LESSONS} lessons across {TRACKS.length} tracks. Every lesson covers why interviewers ask, a step-by-step framework,
        a full worked example, common mistakes, what &ldquo;great&rdquo; sounds like, and three practice questions.
      </p>
      <div className="mt-10">
        <TrackCards />
      </div>
      <Link
        href="/glossary"
        className="mt-8 flex flex-col gap-1 card p-6 shadow-sm transition hover:border-gold sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          <span className="font-serif text-xl font-bold">Tech Glossary</span>
          <span className="mt-1 block text-sm text-navy/70">API, latency, CDN, sharding, embeddings… every term in one plain-English line.</span>
        </span>
        <span className="text-sm font-semibold text-gold-dark">Browse terms →</span>
      </Link>
    </div>
  );
}
