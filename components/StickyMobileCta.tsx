"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BsTelephone } from "react-icons/bs";
import { route } from "@/content/routes";

const SCROLL_THRESHOLD = 600;

const StickyMobileCta = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const trackPhoneClick = () => {
    window.dataLayer?.push({ event: "phone_click", location: "sticky_bar" });
  };

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-[9990] transition-all duration-300 ease-out ${
        visible ? "translate-y-0" : "translate-y-full invisible"
      }`}
    >
      <div className="bg-white/95 backdrop-blur-sm border-t border-black/10 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="flex items-stretch gap-3">
          <a
            href="tel:+38517730093"
            onClick={trackPhoneClick}
            className="flex-1 flex items-center justify-center gap-2 border-2 border-brand-color text-brand-color rounded-full py-3 font-semibold text-sm active:scale-[0.98] transition-transform duration-200"
            aria-label="Nazovite Desk&Co na +385 1 7730 093"
          >
            <BsTelephone className="w-4 h-4" aria-hidden="true" />
            Nazovi
          </a>
          <Link
            href={route("bookTour")}
            className="flex-[1.4] flex items-center justify-center bg-cta-color text-white rounded-full py-3 font-semibold text-sm active:scale-[0.98] transition-transform duration-200"
          >
            Rezerviraj obilazak
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StickyMobileCta;
