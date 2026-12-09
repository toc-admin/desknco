"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { IconType } from "react-icons";
import { BsClock, BsCheckCircle } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import CalendlyEmbed from "@/components/embeds/CalendlyEmbed";
import heroImage from "@/assets/images/heroImage.webp";

type Benefit = {
  icon: IconType;
  title: string;
  description: string;
};

const BookTourPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "book_tour",
    });
  };

  const trackEmailClick = () => {
    window.dataLayer?.push({
      event: "email_click",
      location: "book_tour",
    });
  };

  const benefits: Benefit[] = [
    {
      icon: BsClock,
      title: "30 minuta",
      description: "Dovoljno vremena za razgledavanje",
    },
    {
      icon: HiOutlineUserGroup,
      title: "Osobni pristup",
      description: "Pokazat ćemo vam sve prostore",
    },
    {
      icon: BsCheckCircle,
      title: "Bez obveze",
      description: "Razgledajte bez pritiska",
    },
  ];

  const whatToExpect = [
    {
      step: "1",
      title: "Dobrodošlica",
      description:
        "Dočekat ćemo vas na recepciji i ukratko upoznati s objektom",
    },
    {
      step: "2",
      title: "Razgledavanje",
      description: "Pokazat ćemo vam urede, meeting rooms i business club",
    },
    {
      step: "3",
      title: "Q&A sesija",
      description:
        "Odgovorit ćemo na sva vaša pitanja o prostorima i uvjetima",
    },
    {
      step: "4",
      title: "Sljedeći koraci",
      description:
        "Pomoći ćemo vam pronaći najbolje rješenje za vaše potrebe",
    },
  ];

  const quickInfo = [
    {
      question: "Koliko traje razgledavanje?",
      answer:
        "Razgledavanje obično traje 30 minuta, ali možemo prilagoditi vrijeme prema vašim potrebama.",
    },
    {
      question: "Trebam li što ponijeti?",
      answer:
        "Ne trebate ništa posebno. Dođite s pitanjima i idejama o vašim potrebama za prostorom.",
    },
    {
      question: "Mogu li dovesti kolege?",
      answer:
        "Naravno! Dobrodošli ste dovesti kolege ili partnere koji će koristiti prostor.",
    },
    {
      question: "Gdje se nalazite?",
      answer:
        "TOZ zgrada, Poljačka 56, Zagreb. Samo 5 minuta hoda od Ilice. Parking dostupan.",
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
            alt="Razgledavanje Desk&Co prostora"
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
              Besplatno razgledavanje
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-4xl">
            Zakažite{" "}
            <span className="font-editorial italic font-medium">
              razgledavanje
            </span>
          </h1>
          <p className="mt-6 text-xl text-white/70 max-w-2xl">
            Dođite i pogledajte naše prostore uživo. Pokazat ćemo vam sve
            mogućnosti i pomoći pronaći savršeno rješenje.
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
              Odaberite{" "}
              <span className="font-editorial italic font-medium">termin</span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Pronađite datum i vrijeme koje vam odgovara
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
            <CalendlyEmbed />
          </div>

          {/* Reassurance line */}
          <p className="mt-6 text-sm text-gray-500">
            Ne možete pronaći termin koji vam odgovara? Nazovite nas na{" "}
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

      {/* What to expect — typographic numbered rows */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
              Obilazak
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Što možete{" "}
              <span className="font-editorial italic font-medium">
                očekivati
              </span>
              ?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Vaše razgledavanje u 4 jednostavna koraka
            </p>
          </div>

          <div>
            {whatToExpect.map((item) => (
              <div
                key={item.step}
                className="border-t border-gray-200 last:border-b py-7 md:py-8 grid grid-cols-[3rem_1fr] md:grid-cols-[6rem_18rem_1fr] gap-4 md:gap-12 items-baseline"
              >
                <span className="text-3xl md:text-5xl font-light text-gray-300 tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-500 col-span-2 md:col-span-1 md:pt-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions — typographic contact block */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
              Kontakt
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-16 md:mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Imate dodatna{" "}
                <span className="font-editorial italic font-medium">
                  pitanja
                </span>
                ?
              </h2>
              <p className="mt-6 text-lg text-gray-500 max-w-xl">
                Kontaktirajte nas prije razgledavanja ako imate specifična
                pitanja
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
                <a
                  href="mailto:recepcija@desknco.com"
                  onClick={trackEmailClick}
                  className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                >
                  Pošalji email
                </a>
                <a
                  href="tel:+38517730093"
                  onClick={trackPhoneClick}
                  className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                >
                  +385 1 7730 093
                </a>
              </div>
            </div>

            {/* Quick info — hairline rows */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mb-4">
                Brze informacije
              </p>
              <div>
                {quickInfo.map((item) => (
                  <div
                    key={item.question}
                    className="border-t border-gray-200 last:border-b py-5"
                  >
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {item.question}
                    </h3>
                    <p className="text-gray-500">{item.answer}</p>
                  </div>
                ))}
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

export default BookTourPage;
