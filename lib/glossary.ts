import glossaryJson from "@/generated/glossary.json";

export type GlossaryTerm = {
  term: string;
  slug: string;
  definition: string;
  /** Lessons where this term is auto-linked (first mention per lesson). */
  lessons: { title: string; href: string; track: string }[];
};

export const GLOSSARY = glossaryJson as GlossaryTerm[];
