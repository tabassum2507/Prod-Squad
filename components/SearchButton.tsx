"use client";

import { useEffect, useState } from "react";
import { openSearch } from "./CommandPalette";

export default function SearchButton() {
  const [mod, setMod] = useState("Ctrl");
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setMod("⌘");
  }, []);
  return (
    <button
      type="button"
      onClick={() => openSearch()}
      className="flex shrink-0 items-center gap-2 rounded-lg border-2 border-navy/15 bg-white px-3 py-1.5 text-sm font-medium text-navy/70 transition hover:border-gold hover:text-navy"
      aria-label="Search the playbook"
    >
      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 4 4" strokeLinecap="round" />
      </svg>
      <span className="hidden md:inline">Search</span>
      <kbd className="hidden rounded border border-navy/15 px-1 text-[11px] md:inline">{mod} K</kbd>
    </button>
  );
}
