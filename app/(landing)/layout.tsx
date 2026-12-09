import Link from "next/link";
import LpHeader from "@/components/lp/LpHeader";
import StickyMobileCta from "@/components/StickyMobileCta";

/**
 * Layout za Google Ads landing stranice (/lp/*): slim header bez navigacije,
 * minimalni footer strip i sticky mobilni CTA. Namjerno BEZ NavBar/Footer —
 * minimalno curenje klikova s plaćenog prometa.
 */
export default function LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="bg-white">
      <LpHeader />

      {children}

      <footer className="bg-white border-t border-black/10">
        <div className="w-[min(92%,1800px)] mx-auto py-6 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} The Office Company d.o.o. · Poljačka
            56, Zagreb
          </p>
          <Link
            href="/politika-privatnosti"
            className="underline underline-offset-2 hover:text-gray-900 transition-colors"
          >
            Politika privatnosti
          </Link>
        </div>
      </footer>

      <StickyMobileCta />
    </div>
  );
}
