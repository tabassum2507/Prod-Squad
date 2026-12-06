"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className="card mx-auto flex max-w-3xl items-center gap-3 !border-2 p-2 pl-5 focus-within:!border-gold focus-within:ring-2 focus-within:ring-gold/30"
    >
      <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-navy/50" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 4 4" strokeLinecap="round" />
      </svg>
      <label htmlFor="home-search" className="sr-only">Search the playbook</label>
      <input
        id="home-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search: metric drop, RICE, evals, STAR…"
        className="h-10 min-w-0 flex-1 bg-transparent outline-none placeholder:text-navy/40"
      />
      <button type="submit" className="btn btn-primary btn-sm">
        Search
      </button>
    </form>
  );
}
