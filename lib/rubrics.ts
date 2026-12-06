import questionsJson from "@/content/questions.json";
import type { PracticeTrack } from "./catalog";

// Track-specific grading rubrics, shown openly on the practice page ("How you're graded")
// and sent to the grader verbatim, so what users read is exactly what the AI applies.

export type Dimension = { name: string; description: string };

export const RUBRICS: Record<PracticeTrack, Dimension[]> = {
  "product-sense": [
    { name: "Structure", description: "Clarified the goal, laid out an approach up front, and walked through it in a logical order." },
    { name: "User Empathy", description: "Chose a specific user segment and grounded pain points in real moments of their day or journey." },
    { name: "Creativity", description: "Generated distinct solutions, ranging from simple to ambitious, beyond the obvious answer." },
    { name: "Prioritization", description: "Compared options on impact, effort and risk, made a clear call, and said what's out of scope." },
    { name: "Metrics", description: "Defined a primary success metric tied to the goal, plus guardrails." },
  ],
  analytics: [
    { name: "Structure", description: "Clarified the metric and timeframe, then followed a systematic plan instead of jumping around." },
    { name: "Hypotheses", description: "Generated plausible causes (data issues, internal changes, external factors) and ranked them by likelihood." },
    { name: "Data Thinking", description: "Segmented, decomposed the metric, and named the specific data needed to test each idea." },
    { name: "Root Cause", description: "Narrowed down to the most likely cause and explained how to confirm it." },
    { name: "Communication", description: "Explained reasoning clearly, signposted, and ended with a recommendation or next step." },
  ],
  strategy: [
    { name: "Structure", description: "Used a clear framework (e.g. attractiveness, ability to win, fit) and stayed organised." },
    { name: "Market Understanding", description: "Showed realistic understanding of the market: size, customers, competitors and trends." },
    { name: "Business Judgment", description: "Reasoned about business models, economics and advantages, and reached a clear recommendation." },
    { name: "Tradeoffs", description: "Weighed risks, opportunity cost and alternatives, with success or kill criteria." },
  ],
  execution: [
    { name: "Prioritization", description: "Anchored on the goal and chose what matters most, explicitly deprioritising the rest." },
    { name: "Tradeoffs", description: "Laid out options (including middle paths), weighed impact and risk, and made a decision." },
    { name: "Stakeholder Thinking", description: "Considered users, engineering, leadership and other teams, and how to align and communicate." },
    { name: "Clarity", description: "Gave a crisp, actionable plan with owners, mitigations and how to measure the outcome." },
  ],
  behavioral: [
    { name: "STAR Structure", description: "Brief situation and task, detailed actions, and a clear result, in about two minutes." },
    { name: "Ownership", description: "Made their own role and decisions unmistakable (\"I\", not \"we\"), including the hard parts." },
    { name: "Impact", description: "Showed concrete results, ideally quantified, and why they mattered." },
    { name: "Self-awareness", description: "Reflected honestly on what they learned or would do differently, and showed how it changed them." },
  ],
  "ai-pm": [
    { name: "Problem Fit for AI", description: "Started from the user problem and justified why AI (and which approach) is the right tool, or isn't." },
    { name: "Quality & Evals", description: "Defined what 'good' means and how to measure it: eval sets, rubrics, launch bar, monitoring." },
    { name: "Risk & Guardrails", description: "Anticipated failure modes (hallucinations, safety, privacy, injection) with layered mitigations and human oversight." },
    { name: "Tradeoffs", description: "Balanced quality, cost, latency and user trust, and chose deliberately." },
  ],
  technical: [
    { name: "Requirements Clarity", description: "Pinned down the core use cases, non-functional needs (speed, reliability, security) and what's out of scope before designing." },
    { name: "Technical Understanding", description: "Described sensible components and data flow accurately, at the right depth for a PM, without hand-waving or buzzword soup." },
    { name: "Tradeoff Reasoning", description: "Named the key options (build vs buy, consistency vs speed, cost vs quality), chose deliberately, and explained what's given up." },
    { name: "Scale & Reliability Thinking", description: "Used rough numbers for scale, found the bottleneck, and planned for failures, peaks and graceful degradation." },
    { name: "Communication", description: "Explained clearly for a mixed audience: structured, jargon explained, and tied back to user and business impact." },
  ],
  discovery: [
    { name: "Problem Framing", description: "Reframed requests into the underlying problem or job, with a crisp problem statement." },
    { name: "Research Approach", description: "Picked the right methods (data, interviews, usability tests, surveys) for the question, avoiding bias." },
    { name: "Validation", description: "Identified the riskiest assumption and designed a cheap test with success criteria set in advance." },
    { name: "Learning Loops", description: "Explained how results would change decisions and how learning continues after launch." },
  ],
};

export const SCORE_SCALE = [
  "1 — Missing or off-track",
  "2 — Present but shallow",
  "3 — Solid, hire-able baseline",
  "4 — Strong, specific and well-reasoned",
  "5 — Exceptional, would impress a senior panel",
];

export const QUESTION_BANK = questionsJson as Record<PracticeTrack, string[]>;
