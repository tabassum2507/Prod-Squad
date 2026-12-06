"use client";

import { useState } from "react";
import Link from "next/link";
import { ROLE_LEVELS, getTrack, type RoleLevel } from "@/lib/catalog";
import { buildStartPlan } from "@/lib/startPlan";

const WEEK_OPTIONS = [
  { value: 1, label: "1 week" },
  { value: 2, label: "2 weeks" },
  { value: 3, label: "3 weeks" },
  { value: 4, label: "4 weeks" },
  { value: 6, label: "5+ weeks" },
];

export default function StartPicker() {
  const [role, setRole] = useState<RoleLevel>("APM");
  const [weeks, setWeeks] = useState(4);
  const [productCompany, setProductCompany] = useState(true);
  const plan = buildStartPlan(role, weeks, productCompany);

  return (
    <section className="card p-6 sm:p-8" aria-labelledby="start-heading">
      <h2 id="start-heading" className="text-2xl font-bold">Where should I start?</h2>
      <p className="mt-1 text-navy/70">Tell us your target role and timeline, and we&apos;ll suggest an order.</p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-semibold text-navy/80">I&apos;m interviewing for</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {ROLE_LEVELS.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={r === role}
                onClick={() => setRole(r)}
                className={`rounded-lg border-2 px-4 py-1.5 text-sm font-semibold transition ${
                  r === role ? "border-gold bg-navy text-white" : "border-navy/20 bg-white hover:border-navy/50"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-navy/80">My interview is in</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {WEEK_OPTIONS.map((w) => (
              <button
                key={w.value}
                type="button"
                aria-pressed={w.value === weeks}
                onClick={() => setWeeks(w.value)}
                className={`rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition ${
                  w.value === weeks ? "border-gold bg-navy text-white" : "border-navy/20 bg-white hover:border-navy/50"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm font-medium text-navy/80">
        <input
          type="checkbox"
          checked={productCompany}
          onChange={(e) => setProductCompany(e.target.checked)}
          className="h-4 w-4 accent-[#1b2440]"
        />
        I&apos;m targeting product / tech companies (they often include a technical or system design round)
      </label>

      <div className="mt-6 rounded-xl bg-cream p-5" aria-live="polite">
        <p className="text-sm text-navy/75">{plan.why}</p>
        <ol className="mt-4 space-y-3">
          {plan.phases.map((p) => (
            <li key={p.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <span className="w-24 shrink-0 font-serif font-semibold text-gold-dark">{p.label}</span>
              <div>
                {p.tracks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.tracks.map((slug) => {
                      const t = getTrack(slug);
                      return t ? (
                        <Link
                          key={slug}
                          href={`/learn/${slug}`}
                          className="rounded-md border border-gold bg-navy px-3 py-1 text-xs font-bold text-white hover:bg-navy-light"
                        >
                          {t.name}
                        </Link>
                      ) : null;
                    })}
                  </div>
                )}
                <p className="mt-1 text-sm text-navy/70">{p.focus}</p>
              </div>
            </li>
          ))}
        </ol>
        {plan.core.length < plan.order.length && (
          <p className="mt-4 text-xs text-navy/60">
            If you have time left over:{" "}
            {plan.order
              .slice(plan.core.length)
              .map((s) => getTrack(s)?.name)
              .join(", ")}
            .
          </p>
        )}
        <p className="mt-3 text-sm font-medium"><span className="font-bold text-gold-dark">Tip:</span> {plan.tip}</p>
      </div>
    </section>
  );
}
