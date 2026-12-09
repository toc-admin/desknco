"use client";

import Link from "next/link";
import Image from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight, BsTelephone } from "react-icons/bs";
import ctaImage from "@/assets/images/ctaBackground.webp";

const CTASection = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({ event: "phone_click", location: "cta_section" });
  };

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src={ctaImage}
          alt="Desk&Co Background"
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-[min(92%,1800px)] mx-auto py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="h-px flex-1 bg-white/15" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">
              Kontakt
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Spremni ste za svoj novi{" "}
            <span className="font-editorial italic font-medium">ured</span>?
          </h2>

          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Rezervirajte besplatan obilazak i otkrijte kako Desk&Co može biti
            savršeno mjesto za rast vašeg tima
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href={route("bookTour")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 active:scale-[0.98] transition-all duration-300 flex items-center gap-2">
                Rezervirajte obilazak
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href={route("contact")}>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300">
                Kontaktirajte nas
              </button>
            </Link>
          </div>

          {/* Response promise */}
          <p className="mt-8 text-sm text-white/80">
            Odgovaramo isti radni dan.{" "}
            <a
              href="tel:+38517730093"
              onClick={trackPhoneClick}
              className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
            >
              <BsTelephone className="w-3.5 h-3.5" aria-hidden="true" />
              +385 1 7730 093
            </a>
          </p>

          <p className="mt-3 text-sm text-white/70">
            Ili nam pišite na{" "}
            <a
              href="mailto:recepcija@desknco.com"
              className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
            >
              recepcija@desknco.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
