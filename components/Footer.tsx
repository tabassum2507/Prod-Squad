import Image from "next/image";
import Link from "next/link";

const linkClass = "font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-gold bg-header">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 text-sm text-navy/70 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/brand/product-bet-badge.png"
            alt="The Product Bet: AI, product, experiments"
            width={88}
            height={87}
            className="h-[88px] w-[88px] shrink-0"
          />
          <p>
            <span className="block font-serif text-base font-bold text-navy">Prod Squad</span>
            Built by{" "}
            <a href="https://tabassumkhanum.in" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Tabassum Khanum
            </a>
          </p>
        </div>
        <p>
          Read the{" "}
          <a href="https://blog.tabassumkhanum.in" target="_blank" rel="noopener noreferrer" className={linkClass}>
            blog
          </a>{" "}
          ·{" "}
          <Link href="/glossary" className={linkClass}>
            Tech Glossary
          </Link>{" "}
          · Good luck out there, squad.
        </p>
      </div>
    </footer>
  );
}
