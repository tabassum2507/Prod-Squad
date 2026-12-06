export default function AiNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-navy/60 ${className}`}>
      Don&apos;t paste confidential info — answers are processed by a free AI tier.
    </p>
  );
}
