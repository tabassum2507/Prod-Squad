import GlossaryClient from "./GlossaryClient";
import { GLOSSARY } from "@/lib/glossary";

export const metadata = {
  title: "Tech Glossary",
  description: "Plain-English definitions of the technical terms PMs hear in interviews and engineering meetings.",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <p className="eyebrow">Reference</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Tech Glossary</h1>
      <p className="mt-3 max-w-2xl text-lg text-navy/75">
        {GLOSSARY.length} terms PMs hear in engineering meetings and technical interviews, each in one plain-English line.
        Terms are linked from the lessons where they come up.
      </p>
      <GlossaryClient terms={GLOSSARY} />
    </div>
  );
}
