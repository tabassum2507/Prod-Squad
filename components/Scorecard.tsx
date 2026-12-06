import Link from "next/link";
import { averageScore, type Feedback } from "@/lib/feedback";

function verdict(avg: number) {
  if (avg >= 4.5) return "Offer-ready energy";
  if (avg >= 3.5) return "Strong answer. Polish and ship it";
  if (avg >= 2.5) return "Solid foundation, a few upgrades away";
  if (avg >= 1.5) return "Good start, lots of room to level up";
  return "Warm-up round. Let's build it back up";
}

function Dots({ score }: { score: number }) {
  return (
    <span className="flex gap-1" aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`h-2.5 w-5 rounded-full sm:w-6 ${n <= score ? "bg-gold" : "bg-navy/10"}`} />
      ))}
    </span>
  );
}

export default function Scorecard({ feedback }: { feedback: Feedback }) {
  const avg = averageScore(feedback);
  return (
    <section className="card overflow-hidden" aria-label="Your scorecard">
      <div className="flex flex-col gap-4 bg-navy p-6 text-cream sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow !text-gold">Your scorecard</p>
          <p className="mt-1 font-serif text-2xl font-semibold">{verdict(avg)}</p>
          <p className="mt-2 max-w-xl text-sm text-cream/85">{feedback.summary}</p>
        </div>
        <div className="shrink-0 text-center">
          <p className="font-serif text-5xl font-semibold text-gold">{avg.toFixed(1)}</p>
          <p className="text-xs text-cream/70">average / 5</p>
        </div>
      </div>

      <ul className="divide-y divide-navy/10">
        {feedback.scores.map((d) => (
          <li key={d.dimension} className="p-5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold">{d.dimension}</h3>
              <div className="flex items-center gap-3">
                <Dots score={d.score} />
                <span className="w-8 text-right font-semibold" aria-label={`${d.score} out of 5`}>{d.score}/5</span>
              </div>
            </div>
            <p className="mt-2 text-sm text-navy/75">{d.comment}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-px bg-navy/10 sm:grid-cols-2">
        <div className="bg-paper p-5 sm:p-6">
          <h3 className="font-bold">What worked</h3>
          <ul className="mt-2 space-y-2 text-sm text-navy/80">
            {feedback.strengths.map((s, i) => <li key={i} className="border-l-2 border-gold pl-3">{s}</li>)}
          </ul>
        </div>
        <div className="bg-paper p-5 sm:p-6">
          <h3 className="font-bold">Level up</h3>
          <ul className="mt-2 space-y-2 text-sm text-navy/80">
            {feedback.improvements.map((s, i) => <li key={i} className="border-l-2 border-navy/40 pl-3">{s}</li>)}
          </ul>
        </div>
      </div>

      <div className="border-t border-navy/10 p-5 sm:p-6">
        <h3 className="font-bold">A stronger answer would…</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-navy/80 marker:text-gold-dark">
          {feedback.strongerAnswer.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>

      {feedback.lessonsToReview.length > 0 && (
        <div className="border-t border-navy/10 p-5 sm:p-6">
          <h3 className="font-bold">Lessons to review</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {feedback.lessonsToReview.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-gold/60 bg-gold/10 px-3 py-1.5 text-sm font-medium hover:bg-gold/30">
                {l.title} →
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-navy/10 bg-gold/15 p-5 sm:p-6">
        <p className="eyebrow">The interviewer follows up</p>
        <p className="mt-1 font-serif text-lg font-medium">&ldquo;{feedback.followUp}&rdquo;</p>
      </div>
    </section>
  );
}
