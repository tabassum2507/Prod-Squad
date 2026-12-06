import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";
import SearchButton from "./SearchButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-gold bg-header/95 backdrop-blur">
      {/* Phones: logo + search on the first row, nav on its own full-width row.
          lg and up (1024px+): logo on the left, nav and search on the right in one row. */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2.5">
        <Link href="/" className="group flex items-center gap-3 font-serif text-xl font-bold text-navy lg:mr-auto" aria-label="Prod Squad home">
          {/* The Product Bet stamp, highlighted: gold glow, a stamp-like tilt, and a little press on hover. */}
          <span className="stamp-logo relative grid h-[52px] w-[52px] shrink-0 place-items-center lg:h-16 lg:w-16">
            <span aria-hidden className="absolute inset-[-6px] rounded-full bg-[radial-gradient(circle,rgb(212_168_75/0.45)_0%,rgb(212_168_75/0.15)_55%,transparent_72%)]" />
            <Image
              src="/brand/product-bet-stamp.png"
              alt="The Product Bet"
              width={64}
              height={63}
              priority
              className="relative h-full w-full -rotate-[8deg] drop-shadow-[0_3px_6px_rgb(27_36_64/0.25)] transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:scale-110"
            />
          </span>
          Prod Squad
        </Link>
        <div className="lg:order-3">
          <SearchButton />
        </div>
        <div className="order-3 w-full lg:order-2 lg:w-auto">
          <NavLinks />
        </div>
      </div>
    </header>
  );
}
