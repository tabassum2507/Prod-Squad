import { z } from "zod";
import type { Dimension } from "./rubrics";

// The scorecard returned by the grader. The JSON Schema goes to Gemini's JSON mode
// (responseMimeType + responseJsonSchema); zod re-validates the result on the server.

export type Feedback = {
  summary: string;
  scores: { dimension: string; score: number; comment: string }[];
  strengths: string[];
  improvements: string[];
  followUp: string;
  strongerAnswer: string[];
  lessonsToReview: { title: string; href: string }[];
};

export function feedbackJsonSchema(dimensions: Dimension[], lessonHrefs: string[]) {
  return {
    type: "object",
    properties: {
      summary: { type: "string", description: "1–2 sentence headline verdict." },
      scores: {
        type: "array",
        description: "Exactly one entry per rubric dimension, in rubric order.",
        items: {
          type: "object",
          properties: {
            dimension: { type: "string", enum: dimensions.map((d) => d.name) },
            score: { type: "integer", minimum: 1, maximum: 5 },
            comment: { type: "string", description: "1–2 sentences justifying the score, quoting the answer." },
          },
          required: ["dimension", "score", "comment"],
        },
      },
      strengths: { type: "array", items: { type: "string" }, description: "Exactly 2, each quoting the answer." },
      improvements: { type: "array", items: { type: "string" }, description: "Exactly 2, each quoting the answer and saying what to do instead." },
      followUp: { type: "string", description: "One follow-up question probing the weakest part." },
      strongerAnswer: { type: "array", items: { type: "string" }, description: "4–6 short bullets outlining a stronger answer." },
      lessonsToReview: { type: "array", items: { type: "string", enum: lessonHrefs }, description: "1–2 lesson paths most useful to review." },
    },
    required: ["summary", "scores", "strengths", "improvements", "followUp", "strongerAnswer", "lessonsToReview"],
  };
}

const RawFeedback = z.object({
  summary: z.string().min(1),
  scores: z.array(z.object({ dimension: z.string(), score: z.number().int().min(1).max(5), comment: z.string().min(1) })),
  strengths: z.array(z.string().min(1)).min(1),
  improvements: z.array(z.string().min(1)).min(1),
  followUp: z.string().min(1),
  strongerAnswer: z.array(z.string().min(1)).min(1),
  lessonsToReview: z.array(z.string()).default([]),
});

/** Validate raw model JSON against the rubric. Returns null if it doesn't fit. */
export function parseFeedback(
  raw: unknown,
  dimensions: Dimension[],
  lessons: { title: string; href: string }[]
): Feedback | null {
  const parsed = RawFeedback.safeParse(raw);
  if (!parsed.success) return null;
  const f = parsed.data;

  // Every rubric dimension must be scored exactly once; reorder to rubric order.
  const scores = dimensions.map((d) => f.scores.find((s) => s.dimension === d.name));
  if (scores.some((s) => !s) || f.scores.length !== dimensions.length) return null;

  const valid = new Map(lessons.map((l) => [l.href, l]));
  let review = [...new Set(f.lessonsToReview)].map((h) => valid.get(h)).filter((l): l is { title: string; href: string } => Boolean(l));
  if (!review.length && lessons[0]) review = [lessons[0]];

  return {
    summary: f.summary,
    scores: scores as Feedback["scores"],
    strengths: f.strengths.slice(0, 2),
    improvements: f.improvements.slice(0, 2),
    followUp: f.followUp,
    strongerAnswer: f.strongerAnswer.slice(0, 8),
    lessonsToReview: review.slice(0, 2),
  };
}

export const averageScore = (f: Feedback) => f.scores.reduce((s, d) => s + d.score, 0) / f.scores.length;
