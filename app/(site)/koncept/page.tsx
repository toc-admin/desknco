import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/concept/TrustBar";
import ServicesDecision from "@/components/concept/ServicesDecision";
import GalleryMoment from "@/components/concept/GalleryMoment";
import IncludedStrip from "@/components/concept/IncludedStrip";
import HeritageInterlude from "@/components/concept/HeritageInterlude";
import ConceptLocation from "@/components/concept/LocationSection";
import FinalCTA from "@/components/concept/FinalCTA";
import ConceptFAQ from "@/components/concept/ConceptFAQ";

export const metadata: Metadata = {
  title: "Koncept — Desk&Co",
  robots: { index: false, follow: false },
};

/**
 * Konceptna naslovnica — "iz tame u svjetlo".
 * Tamni atmosferični hero, zatim stranica otvara u toplo svjetlo (linen),
 * s jednim tamnim pojasom u sredini (uključeno + TOZ priča) — ritam prostora.
 */
export default function KonceptPage() {
  return (
    <main className="bg-linen">
      <HeroSection />
      <TrustBar />
      <ServicesDecision />
      <GalleryMoment />
      <IncludedStrip />
      <HeritageInterlude />
      <ConceptLocation />
      <FinalCTA />
      <ConceptFAQ />
    </main>
  );
}
