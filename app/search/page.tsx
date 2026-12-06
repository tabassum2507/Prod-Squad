import { Suspense } from "react";
import SearchClient from "./SearchClient";

export const metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <p className="eyebrow">Search</p>
      <h1 className="mt-2 text-4xl font-extrabold">Search the playbook</h1>
      <Suspense fallback={<div className="mt-8 h-40 animate-pulse rounded-2xl bg-navy/5" />}>
        <SearchClient />
      </Suspense>
    </div>
  );
}
