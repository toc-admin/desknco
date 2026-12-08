import type { Metadata } from "next";
import { Fraunces } from "next/font/google";

import K3Header from "@/components/koncept3/K3Header";
import K3Hero from "@/components/koncept3/K3Hero";
import K3About from "@/components/koncept3/K3About";
import K3Ledger from "@/components/koncept3/K3Ledger";
import K3Community from "@/components/koncept3/K3Community";
import K3Visit from "@/components/koncept3/K3Visit";
import K3Footer from "@/components/koncept3/K3Footer";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces-k3",
});

export const metadata: Metadata = {
  title: "Koncept 3 — Desk&Co",
  robots: { index: false, follow: false },
};

/**
 * Koncept 3 — "privatni poslovni klub".
 * Topla krem podloga, Fraunces naslovi s istaknutim kurzivnim frazama,
 * razvedene foto-trake i razbacani kolaži — editorial smirenost, ne katalog.
 */
export default function Koncept3Page() {
  return (
    <div
      className={`${fraunces.variable} min-h-screen bg-[#F0ECE1] font-sans text-[#211E16] antialiased`}
    >
      <K3Header />
      <main>
        <K3Hero />
        <K3About />
        <K3Ledger />
        <K3Community />
        <K3Visit />
      </main>
      <K3Footer />
    </div>
  );
}
