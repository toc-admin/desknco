"use client";

import Link from "next/link";
import { route } from "@/content/routes";
import { BsArrowRight, BsTelephone } from "react-icons/bs";

const CTASection = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({ event: "phone_click", location: "cta_section" });
  };

  const trackEmailClick = () => {
    window.dataLayer?.push({ event: "email_click", location: "cta_section" });
  };

  return (
    <section className="bg-[#0F1216]">
      <div className="w-[min(92%,1800px)] mx-auto py-28 md:py-36">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-16 lg:gap-24 items-start">
          {/* Left — editorial close */}
          <div>
            {/* Kicker (dark variant) */}
            <div className="mb-6 flex items-center gap-4" aria-hidden="true">
              <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">
                Kontakt
              </span>
              <span className="h-px flex-1 bg-white/15" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Spremni ste za svoj novi{" "}
              <span className="font-editorial italic font-medium">ured</span>?
            </h2>

            <p className="mt-6 text-lg text-white/60 max-w-xl">
              Rezervirajte besplatan obilazak i otkrijte kako Desk&Co može biti
              savršeno mjesto za rast vašeg tima.
            </p>

            {/* CTA row */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                href={route("bookTour")}
                className="group inline-flex items-center gap-3 bg-white text-black rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] transition-all"
              >
                Rezervirajte obilazak
                <span className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <BsArrowRight aria-hidden="true" />
                </span>
              </Link>
              <Link
                href={route("contact")}
                className="inline-flex items-center justify-center border border-white/40 text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300"
              >
                Kontaktirajte nas
              </Link>
            </div>

            {/* Response promise */}
            <p className="mt-8 text-sm text-white/80">
              Odgovaramo isti radni dan.{" "}
              <a
                href="tel:+38517730093"
                onClick={trackPhoneClick}
                className="inline-flex items-center gap-1.5 font-semibold text-white/80 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors"
              >
                <BsTelephone className="w-3.5 h-3.5" aria-hidden="true" />
                +385 1 7730 093
              </a>
            </p>

            <p className="mt-3 text-sm text-white/60">
              Ili nam pišite na{" "}
              <a
                href="mailto:recepcija@desknco.com"
                onClick={trackEmailClick}
                className="text-white/80 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors"
              >
                recepcija@desknco.com
              </a>
            </p>
          </div>

          {/* Right — quiet info column */}
          <div className="hidden lg:block border-l border-white/10 pl-10 space-y-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Obilasci
              </p>
              <p className="mt-2 text-white/80">radnim danom 9–16 h</p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Telefon
              </p>
              <a
                href="tel:+38517730093"
                onClick={trackPhoneClick}
                className="mt-2 inline-block text-white/80 hover:text-white transition-colors"
              >
                +385 1 7730 093
              </a>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Adresa
              </p>
              <p className="mt-2 text-white/80">Poljačka 56, Zagreb</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
