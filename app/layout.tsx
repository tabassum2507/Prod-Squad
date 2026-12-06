import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Prod Squad — Interview prep for future product people", template: "%s — Prod Squad" },
  description:
    "Learn the PM playbook, ask anything, then practice with an AI interviewer that grades you. For APM, PM and AI PM candidates.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject attributes
          into <html>/<body> before React hydrates. Only affects these elements' own attributes. */}
      <body className="flex min-h-screen flex-col antialiased" suppressHydrationWarning>
        <Header />
        <main className="w-full flex-1">{children}</main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
