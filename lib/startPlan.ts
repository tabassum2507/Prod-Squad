import type { RoleLevel } from "./catalog";

// Rule-based "Where should I start?" recommendations. No AI needed.

const BASE_ORDER: Record<RoleLevel, string[]> = {
  APM: ["start-here", "product-sense", "analytics", "behavioral", "execution", "discovery", "strategy", "ai-pm"],
  PM: ["start-here", "product-sense", "execution", "analytics", "strategy", "behavioral", "discovery", "ai-pm"],
  "AI PM": ["start-here", "ai-pm", "product-sense", "analytics", "execution", "behavioral", "discovery", "strategy"],
};

/**
 * Where "Technical PM & System Design" slots in. AI PM loops nearly always probe
 * system design (LLM architecture, RAG), and PM loops at product/tech companies
 * often include a technical round, so it moves up for those.
 */
function technicalIndex(role: RoleLevel, productCompany: boolean) {
  if (role === "AI PM") return 2; // right after the AI PM track
  if (role === "PM") return productCompany ? 3 : 7;
  return productCompany ? 5 : 8; // APM
}

const WHY: Record<RoleLevel, string> = {
  APM: "APM loops lean on product sense, metrics and behavioral rounds, and they hire for potential, so nail the fundamentals first.",
  PM: "PM loops add execution and strategy rounds, and they test your judgement on tradeoffs, so those move up the list.",
  "AI PM":
    "AI PM loops add rounds on evals, model tradeoffs and AI system design, so the AI PM and Technical tracks come right after the basics.",
};

export type PlanPhase = { label: string; tracks: string[]; focus: string };
export type StartPlan = { order: string[]; core: string[]; phases: PlanPhase[]; why: string; tip: string };

/** How many tracks to cover properly, given the time available. */
function coreCount(weeks: number, total: number) {
  if (weeks <= 1) return 3;
  if (weeks === 2) return 5;
  if (weeks === 3) return 6;
  return total;
}

export function buildStartPlan(role: RoleLevel, weeks: number, productCompany = true): StartPlan {
  const order = [...BASE_ORDER[role]];
  order.splice(technicalIndex(role, productCompany), 0, "technical");
  const core = order.slice(0, coreCount(weeks, order.length));
  const phases: PlanPhase[] = [];

  if (weeks <= 1) {
    phases.push({ label: "Days 1–2", tracks: core.slice(0, 2), focus: "Read the core lessons, then do one timed mock to find your baseline." });
    phases.push({ label: "Days 3–5", tracks: core.slice(2), focus: "Learn the remaining frameworks and do one mock interview a day." });
    phases.push({ label: "Days 6–7", tracks: [], focus: "Mock interviews only: answer the follow-ups and rehearse your stories." });
  } else {
    const learningWeeks = weeks - 1; // the final week is always simulation
    const perWeek = Math.ceil(core.length / learningWeeks);
    for (let w = 0; w < learningWeeks; w++) {
      const tracks = core.slice(w * perWeek, (w + 1) * perWeek);
      if (!tracks.length) break;
      phases.push({
        label: `Week ${w + 1}`,
        tracks,
        focus: w === 0 ? "Learn the frameworks and take a baseline mock in each area." : "Keep learning, and do a mock interview every day.",
      });
    }
    phases.push({
      label: `Week ${phases.length + 1}${weeks > phases.length + 1 ? `–${weeks}` : ""}`,
      tracks: [],
      focus: "Simulation: back-to-back mocks, follow-up questions, and company-specific prep.",
    });
  }

  const why =
    WHY[role] +
    (role !== "AI PM" && productCompany
      ? core.includes("technical")
        ? " Product and tech companies often add a technical or system design round, so the Technical track is in your core plan."
        : " Product and tech companies often add a technical round: if you have spare time, skim the Technical track."
      : "");
  const tip =
    weeks <= 2
      ? "Short on time? Spend about two-thirds of every session practising out loud, not reading."
      : "Aim for about 60–90 minutes a day: 15 minutes learning, 45 minutes practising, 15 minutes reviewing feedback.";

  return { order, core, phases, why, tip };
}
