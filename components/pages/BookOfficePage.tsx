"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { BsClock, BsCheckCircle, BsArrowRight } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import OfficeRndEmbed from "@/components/embeds/OfficeRndEmbed";
import heroImage from "@/assets/images/office.webp";

const OFFICES_BOOKING_URL =
  "https://e-commerce.officernd.com/deskandco/search-results?type=hotdesk&listingType=resource&minPrice=0&maxPrice=500&periodStart=2025-10-23T06%3A00%3A00.000Z&periodEnd=2025-10-23T07%3A00%3A00.000Z&language=en-us";

type Benefit = {
  icon: IconType;
  title: string;
  description: string;
};

const BookOfficePage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "book_office",
    });
  };

  const benefits: Benefit[] = [
    {
      icon: BsClock,
      title: "Fleksibilno rezerviranje",
      description: "Po satu ili danu",
    },
    {
      icon: HiOutlineUserGroup,
      title: "Različite veličine",
      description: "Za 1-12 osoba",
    },
    {
      icon: BsCheckCircle,
      title: "Sve uključeno",
      description: "Internet, oprema, čišćenje",
    },
  ];

  return (
    <>
      {/* Hero — dark image, shell, left */}
      <section className="relative overflow-hidden bg-[#0F1216]">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroImage}
            alt="Rezervacija ureda u Desk&Co"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40" />
        </motion.div>

        <div className="relative z-10 w-[min(92%,1800px)] mx-auto pt-40 pb-16 md:pt-52 md:pb-24">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/60">
              Rezervacija ureda
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-4xl">
            Pronađite i rezervirajte svoj{" "}
            <span className="font-editorial italic font-medium">ured</span>
          </h1>
          <p className="mt-6 text-xl text-white/70 max-w-2xl">
            Odaberite datum, vrijeme i veličinu prostora. Rezervirajte u
            nekoliko klikova.
          </p>
        </div>
      </section>

      {/* Booking — clean full-width shell block */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
              Rezervacija
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Odaberite datum i{" "}
              <span className="font-editorial italic font-medium">prostor</span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Pregledajte dostupnost i rezervirajte odmah
            </p>
          </div>

          {/* Benefits — typographic list */}
          <div className="border-t border-gray-200 py-10 md:py-12 grid sm:grid-cols-3 gap-x-12 gap-y-8 mb-10 md:mb-12">
            {benefits.map((benefit) => (
              <div key={benefit.title}>
                <div className="flex items-center gap-3 mb-1.5">
                  <benefit.icon
                    className="w-5 h-5 text-gray-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold text-gray-900">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-gray-500 pl-8">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Embed — hairline-framed container */}
          <div className="border border-gray-200 rounded-sm p-2 md:p-3">
            <OfficeRndEmbed src={OFFICES_BOOKING_URL} title="Offices Booking" />
          </div>

          {/* Reassurance line */}
          <p className="mt-6 text-sm text-gray-500">
            <strong className="text-gray-900">Savjet:</strong> Odaberite datum
            i vrijeme, zatim pregledajte dostupne prostore. Za pomoć
            kontaktirajte nas na{" "}
            <a
              href="tel:+38517730093"
              onClick={trackPhoneClick}
              className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              +385 1 7730 093
            </a>
          </p>
        </div>
      </section>

      {/* Help — typographic hairline rows */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
              Pomoć
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 md:mb-16">
            Trebate{" "}
            <span className="font-editorial italic font-medium">pomoć</span>?
          </h2>

          <div>
            <div className="border-t border-gray-200 py-8 md:py-10 grid md:grid-cols-2 gap-4 md:gap-12">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                Ne možete pronaći slobodan termin?
              </h3>
              <div>
                <p className="text-gray-500 mb-3">
                  Kontaktirajte nas direktno i pomoći ćemo vam pronaći najbolje
                  rješenje.
                </p>
                <a
                  href="tel:+38517730093"
                  onClick={trackPhoneClick}
                  className="group inline-flex items-center gap-2 font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                >
                  Nazovite nas: +385 1 7730 093
                  <BsArrowRight
                    className="group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="border-t border-b border-gray-200 py-8 md:py-10 grid md:grid-cols-2 gap-4 md:gap-12">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                Trebate dugoročni najam?
              </h3>
              <div>
                <p className="text-gray-500 mb-3">
                  Za dugoročni najam ureda nudimo specijalne uvjete i cijene.
                </p>
                <Link
                  href={route("longTerm")}
                  className="group inline-flex items-center gap-2 font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                >
                  Saznaj više
                  <BsArrowRight
                    className="group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slim dark strip — closes dark into footer */}
      <section className="bg-[#0F1216] py-10">
        <div className="w-[min(92%,1800px)] mx-auto flex items-center gap-4">
          <p className="text-white/60">
            Radije telefonom?{" "}
            <a
              href="tel:+38517730093"
              onClick={trackPhoneClick}
              className="font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
            >
              +385 1 7730 093
            </a>
          </p>
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </div>
      </section>
    </>
  );
};

export default BookOfficePage;
