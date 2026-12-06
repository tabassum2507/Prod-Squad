"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/ask", label: "Ask" },
  { href: "/practice", label: "Practice" },
  { href: "/progress", label: "Progress" },
  { href: "/glossary", label: "Glossary" },
];

export default function NavLinks() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <nav aria-label="Main" className="-mx-1 flex items-center overflow-x-auto text-[15px] font-semibold">
      {NAV.map((n) => {
        const active = isActive(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={active ? "page" : undefined}
            // On phones the logo links home, so "Home" is hidden to fit the other five links.
            className={`whitespace-nowrap px-2 py-1.5 transition sm:px-3 ${n.href === "/" ? "hidden sm:block" : ""} ${
              active ? "text-gold-dark" : "text-navy hover:text-gold-dark"
            }`}
          >
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}
