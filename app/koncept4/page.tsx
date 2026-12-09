import type { CSSProperties } from "react";
import type { Metadata } from "next";

import K4About from "@/components/koncept4/K4About";
import K4Contact from "@/components/koncept4/K4Contact";
import K4Footer from "@/components/koncept4/K4Footer";
import K4Header from "@/components/koncept4/K4Header";
import K4Hero from "@/components/koncept4/K4Hero";
import K4Map from "@/components/koncept4/K4Map";
import K4Marquee from "@/components/koncept4/K4Marquee";
import K4News from "@/components/koncept4/K4News";
import K4Philosophy from "@/components/koncept4/K4Philosophy";
import K4Pricing from "@/components/koncept4/K4Pricing";
import K4Triptych from "@/components/koncept4/K4Triptych";

export const metadata: Metadata = {
  title: "Koncept 4 — Desk&Co",
  robots: { index: false, follow: false },
};

/**
 * Koncept 4 — "švicarski arhitektonski" (NEXT Bali referenca).
 * Čista bijela podloga, Helvetica verzal, jedan taupe akcent (#8A7262),
 * hairline linije kao struktura — bez zaobljenja, bez sjena.
 */
export default function Koncept4Page() {
  return (
    <div
      className="min-h-screen bg-white text-[#121212] antialiased [font-family:var(--font-swiss)]"
      style={{ "--font-swiss": '"Helvetica Neue", Helvetica, Arial, sans-serif' } as CSSProperties}
    >
      <K4Header />
      <main>
        {/* Hero + triptih = jedan viewport (nav je h-16 = 64px) */}
        <div className="flex flex-col md:h-[calc(100vh-64px)] md:min-h-[620px]">
          <K4Hero />
          <div className="min-h-0 flex-1">
            <K4Triptych />
          </div>
        </div>
        <K4Marquee />
        <K4About />
        <K4Pricing />
        <K4Philosophy />
        <K4News />
        <K4Contact />
        <K4Map />
      </main>
      <K4Footer />
    </div>
  );
}
