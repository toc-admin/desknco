"use client";

import Link from "next/link";
import { BsTelephone } from "react-icons/bs";
import DesknCo from "@/components/logo/DesknCo";

/**
 * Slim bijeli header za Ads landing stranice — bez navigacije (minimalno
 * curenje klikova): samo logo prema naslovnici i telefonski CTA.
 */
const LpHeader = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({ event: "phone_click", location: "lp_header" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-black/10">
      <div className="w-[min(92%,1800px)] mx-auto h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Desk&Co — naslovnica"
          className="shrink-0 [&_path[fill='white']]:fill-black"
        >
          <DesknCo />
        </Link>

        <a
          href="tel:+38517730093"
          onClick={trackPhoneClick}
          className="inline-flex items-center gap-2 bg-black text-white rounded-full px-5 py-2.5 text-sm font-semibold active:scale-[0.98] hover:bg-gray-800 transition-all"
          aria-label="Nazovite Desk&Co na +385 1 7730 093"
        >
          <BsTelephone className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">+385 1 7730 093</span>
          <span className="sm:hidden">Nazovite</span>
        </a>
      </div>
    </header>
  );
};

export default LpHeader;
