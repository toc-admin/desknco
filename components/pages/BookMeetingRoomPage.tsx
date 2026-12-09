"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { IconType } from "react-icons";
import { BsDisplay, BsClock, BsCheckCircle } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import { TbPresentation } from "react-icons/tb";
import { FaCoffee } from "react-icons/fa";
import OfficeRndEmbed from "@/components/embeds/OfficeRndEmbed";
import heroImage from "@/assets/images/meetingRoom.webp";

const MEETING_ROOMS_BOOKING_URL =
  "https://e-commerce.officernd.com/deskandco/search-results?type=meeting_room&listingType=resource&minPrice=0&maxPrice=500&periodStart=2025-10-17T06%3A30%3A00.000Z&periodEnd=2025-10-17T07%3A30%3A00.000Z&language=en-us";

type IconCard = {
  icon: IconType;
  title: string;
  description: string;
};

const BookMeetingRoomPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "book_meeting_room",
    });
  };

  const trackEmailClick = () => {
    window.dataLayer?.push({
      event: "email_click",
      location: "book_meeting_room",
    });
  };

  const features: IconCard[] = [
    {
      icon: BsDisplay,
      title: "Full HD ekran",
      description: "Za prezentacije",
    },
    {
      icon: TbPresentation,
      title: "Bijela ploča",
      description: "Za brainstorming",
    },
    {
      icon: FaCoffee,
      title: "Catering opcija",
      description: "Kava, voda, zalogaji",
    },
  ];

  const capacity: IconCard[] = [
    {
      icon: HiOutlineUserGroup,
      title: "Do 8 osoba",
      description: "Idealno za sastanke",
    },
    {
      icon: BsClock,
      title: "Od 40€/sat",
      description: "Fleksibilno po satu",
    },
    {
      icon: BsCheckCircle,
      title: "Sve uključeno",
      description: "Oprema i internet",
    },
  ];

  const info = [
    {
      title: "Radno vrijeme",
      description:
        "Sobe za sastanke dostupne su radnim danima od 8:00 do 17:00h.",
    },
    {
      title: "Otkazivanje",
      description: "Besplatno otkazivanje uz obavijest 4 sata unaprijed.",
    },
    {
      title: "Catering",
      description: "Naručite prilikom rezervacije ili dan unaprijed.",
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
            alt="Soba za sastanke u Desk&Co"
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
              Rezervacija meeting prostorija
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-4xl">
            Rezervirajte sobu za{" "}
            <span className="font-editorial italic font-medium">sastanak</span>
          </h1>
          <p className="mt-6 text-xl text-white/70 max-w-2xl">
            Profesionalno opremljene sobe za sastanke do 8 osoba. Rezervirajte
            po satu.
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
              <span className="font-editorial italic font-medium">
                vrijeme
              </span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Provjerite dostupnost i rezervirajte trenutno
            </p>
          </div>

          {/* Capacity — typographic list */}
          <div className="border-t border-gray-200 py-10 md:py-12 grid sm:grid-cols-3 gap-x-12 gap-y-8">
            {capacity.map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-3 mb-1.5">
                  <item.icon
                    className="w-5 h-5 text-gray-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                </div>
                <p className="text-gray-500 pl-8">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Equipment — typographic list */}
          <div className="border-t border-gray-200 py-10 md:py-12 mb-10 md:mb-12">
            <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mb-6">
              Što je uključeno?
            </p>
            <div className="grid sm:grid-cols-3 gap-x-12 gap-y-8">
              {features.map((feature) => (
                <div key={feature.title}>
                  <div className="flex items-center gap-3 mb-1.5">
                    <feature.icon
                      className="w-5 h-5 text-gray-400"
                      aria-hidden="true"
                    />
                    <h3 className="font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-gray-500 pl-8">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Embed — hairline-framed container */}
          <div className="border border-gray-200 rounded-sm p-2 md:p-3">
            <OfficeRndEmbed
              src={MEETING_ROOMS_BOOKING_URL}
              title="Meeting Rooms Booking"
            />
          </div>

          {/* Reassurance line */}
          <p className="mt-6 text-sm text-gray-500">
            <strong className="text-gray-900">Savjet:</strong> Minimalno
            trajanje rezervacije je 1 sat. Za sastanke duže od 4 sata
            preporučujemo catering. Kontakt:{" "}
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

      {/* Additional info — typographic hairline rows */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
              Informacije
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 md:mb-16">
            Dodatne{" "}
            <span className="font-editorial italic font-medium">
              informacije
            </span>
          </h2>

          <div>
            {info.map((item) => (
              <div
                key={item.title}
                className="border-t border-gray-200 py-7 md:py-8 grid md:grid-cols-[18rem_1fr] gap-2 md:gap-12"
              >
                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.description}</p>
              </div>
            ))}

            {/* Help row */}
            <div className="border-t border-b border-gray-200 py-7 md:py-8 grid md:grid-cols-[18rem_1fr] gap-2 md:gap-12">
              <h3 className="text-xl font-bold text-gray-900">
                Trebate pomoć pri rezervaciji?
              </h3>
              <div>
                <p className="text-gray-500 mb-3">
                  Naša recepcija dostupna je za sva pitanja
                </p>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                  <a
                    href="tel:+38517730093"
                    onClick={trackPhoneClick}
                    className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                  >
                    Nazovi nas
                  </a>
                  <a
                    href="mailto:recepcija@desknco.com"
                    onClick={trackEmailClick}
                    className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                  >
                    Pošalji email
                  </a>
                </div>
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

export default BookMeetingRoomPage;
