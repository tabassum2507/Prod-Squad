import type { SnippetPart } from "@/lib/search";

/** Renders a search snippet with matches wrapped in <mark> (no HTML injection). */
export default function Highlight({ parts }: { parts: SnippetPart[] }) {
  return (
    <>
      {parts.map((p, i) => (p.hit ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))}
    </>
  );
}
