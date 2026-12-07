import { ERROR_LABELS, type AiError } from "@/lib/aiErrors";

/**
 * A failed AI request: a specific label ("AI took too long", "Free AI quota reached", ...),
 * the server's message, recovery actions, and (development only) the raw error details.
 */
export default function ErrorCard({ error, children, className = "" }: { error: AiError; children?: React.ReactNode; className?: string }) {
  const stopped = error.type === "stopped";
  return (
    <div
      role="alert"
      className={`rounded-xl border p-4 text-sm ${stopped ? "border-navy/15 bg-cream/60 text-navy" : "border-red-300 bg-red-50 text-red-900"} ${className}`}
    >
      <p className="font-semibold">{ERROR_LABELS[error.type]}</p>
      <p className="mt-1 opacity-90">{error.message}</p>
      {error.debug != null && (
        <details className="mt-2">
          <summary className="cursor-pointer text-xs font-medium opacity-80">Technical details (development only)</summary>
          <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white/70 p-3 text-xs text-navy">
            {JSON.stringify(error.debug, null, 2)}
          </pre>
        </details>
      )}
      {children && <div className="mt-3 flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
