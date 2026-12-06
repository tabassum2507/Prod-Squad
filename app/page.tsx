import Link from "next/link";
import StartPicker from "@/components/StartPicker";
import TrackCards from "@/components/TrackCards";
import HomeSearch from "@/components/HomeSearch";
import { PRACTICE_TRACKS, TOTAL_LESSONS, TRACKS } from "@/lib/catalog";
import { GLOSSARY } from "@/lib/glossary";

const STATS = [
  { value: String(TOTAL_LESSONS), label: "interview-ready lessons" },
  { value: String(TRACKS.length), label: "tracks, APM to AI PM" },
  { value: String(PRACTICE_TRACKS.length), label: "rubrics the AI grades on" },
];

const FEATURES = [
  {
    kind: "Learn",
    tag: "Playbook",
    title: "Learn the playbook",
    body: "Frameworks, a fully worked sample answer, common mistakes and what “great” sounds like, for every round.",
    highlight: `${TOTAL_LESSONS} lessons · ${GLOSSARY.length}-term glossary`,
    href: "/learn",
    cta: "Start learning",
  },
  {
    kind: "Ask",
    tag: "Grounded AI",
    title: "Ask the Squad",
    body: "Ask anything about PM interviews and get answers from the playbook first, with links to the lessons used.",
    highlight: "Cites its sources · labels anything else",
    href: "/ask",
    cta: "Ask a question",
  },
  {
    kind: "Practice",
    tag: "AI grading",
    title: "Mock interviews",
    body: "Answer a real-style question and get a scorecard on that round's rubric, quoted feedback and a follow-up.",
    highlight: "Open rubric · quoted feedback",
    href: "/practice",
    cta: "Start a mock",
  },
];

/** Decorative preview of a scorecard, in the gold-framed spot where the portfolio site has its illustration. */
function ScorecardPreview() {
  const dims = [
    ["Structure", 4],
    ["User Empathy", 4],
    ["Creativity", 3],
    ["Prioritization", 4],
    ["Metrics", 3],
  ] as const;
  return (
    <figure className="relative rounded-2xl border-[3px] border-gold bg-white p-5 shadow-xl sm:p-6" aria-label="Example mock interview scorecard">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Mock interview · Product Sense</p>
          <p className="mt-2 font-serif text-lg font-bold leading-snug">&ldquo;Design a product for first-time job seekers.&rdquo;</p>
        </div>
        <div className="shrink-0 rounded-xl bg-navy px-3 py-2 text-center">
          <p className="font-serif text-2xl font-bold leading-none text-gold">3.6</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">avg / 5</p>
        </div>
      </div>
      <ul className="mt-4 space-y-2.5">
        {dims.map(([name, score]) => (
          <li key={name} className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium">{name}</span>
            <span className="flex gap-1" aria-label={`${score} out of 5`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={`h-2 w-5 rounded-full ${n <= score ? "bg-gold" : "bg-navy/10"}`} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className="highlight mt-4 text-sm">&ldquo;You picked a clear segment. Next time, end with one north-star metric.&rdquo;</p>
      <span aria-hidden className="absolute -right-3 -top-3 rotate-6 rounded-lg border-2 border-gold bg-navy px-2.5 py-1 text-xs font-bold text-gold shadow-md">
        AI graded
      </span>
    </figure>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-5 py-12 sm:py-16">
      {/* Hero */}
      <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">Welcome to the squad · APM · PM · AI PM</p>
          <h1 className="mt-4 text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">Prod Squad.</h1>
          <p className="mt-5 font-serif text-2xl font-bold leading-snug text-navy sm:text-3xl">
            Interview prep for future product people.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy/65 sm:text-xl">
            Learn the PM playbook, ask anything, then practice with an AI interviewer that grades you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/practice" className="btn btn-primary btn-lg">
              Start a mock interview →
            </Link>
            <Link href="/learn" className="btn btn-secondary btn-lg">
              Read the playbook
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl bg-butter px-4 py-4 sm:px-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-3xl font-black sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-xs text-navy/65 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
          <ScorecardPreview />
        </div>
      </section>

      <HomeSearch />

      {/* What you can do */}
      <section aria-labelledby="features-heading">
        <p className="eyebrow">How it works</p>
        <h2 id="features-heading" className="mt-2 text-4xl font-extrabold">Learn it. Ask it. Practise it.</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="card flex flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{f.kind}</span>
                <span className="eyebrow">{f.tag}</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold">{f.title}</h3>
              <p className="mt-2 flex-1 text-navy/65">{f.body}</p>
              <p className="highlight mt-5 text-sm">{f.highlight}</p>
              <Link href={f.href} className="btn btn-primary btn-sm mt-5 self-start">
                {f.cta} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <StartPicker />

      <section aria-labelledby="tracks-heading">
        <p className="eyebrow">The playbook</p>
        <h2 id="tracks-heading" className="mt-2 text-4xl font-extrabold">The tracks</h2>
        <p className="mt-2 text-navy/65">Pick any track. Your progress is saved in this browser.</p>
        <div className="mt-8">
          <TrackCards />
        </div>
      </section>
    </div>
  );
}
