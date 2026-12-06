import ProgressClient from "./ProgressClient";

export const metadata = { title: "Your squad stats" };

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
      <p className="eyebrow">Progress</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Your squad stats</h1>
      <p className="mt-3 text-lg text-navy/75">Saved only in this browser. No account, no tracking.</p>
      <ProgressClient />
    </div>
  );
}
