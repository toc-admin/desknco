"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { BsWifi, BsClock, BsArrowRight, BsTelephone } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import { FaCheck } from "react-icons/fa";
import { MdEventAvailable } from "react-icons/md";
import dnevniImage from "@/assets/images/longTerm.webp";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type Feature = {
  icon: IconType;
  title: string;
  description: string;
};

const DailyRentalPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "daily_rental_cta",
    });
  };

  const features: Feature[] = [
    {
      icon: HiOutlineUserGroup,
      title: "1-7 osoba",
      description: "Fleksibilan kapacitet prema vašim potrebama",
    },
    {
      icon: BsWifi,
      title: "1 Gbps Internet",
      description: "Brza i stabilna veza za sve potrebe",
    },
    {
      icon: BsClock,
      title: "8:30 - 16:30h",
      description: "Radno vrijeme tijekom radnih dana",
    },
    {
      icon: MdEventAvailable,
      title: "Bez obveza",
      description: "Rezervirajte samo kada vam treba",
    },
  ];

  const included = [
    "Recepcija i concierge usluge",
    "Pristup business clubu",
    "Brzi internet (1 Gbps)",
    "Mogućnost parkirnog mjesta",
    "Potpuno opremljen prostor",
    "Čišćenje i održavanje",
  ];

  const useCases = [
    {
      title: "Projektni timovi",
      description:
        "Trebate prostor za intenzivan rad na projektu nekoliko dana?",
    },
    {
      title: "Sastanci s klijentima",
      description: "Impresionrajte klijente profesionalnim prostorom",
    },
    {
      title: "Remote radnici",
      description: "Povremeno trebate ured umjesto rada od kuće?",
    },
    {
      title: "Privremeni poslovi",
      description: "Radite na kratkoročnom projektu u Zagrebu?",
    },
    {
      title: "Business putovanja",
      description: "Trebate ured dok ste poslovno u gradu?",
    },
    {
      title: "Event organizacija",
      description: "Prostor za pripremu ili koordinaciju događaja",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Odaberite ured online",
      description: "Odaberite datum i ured online",
    },
    {
      step: "02",
      title: "Plaćanje",
      description: "Jednostavno online plaćanje putem kartice",
    },
    {
      step: "03",
      title: "Dođite i radite",
      description: "Sve je spremno - samo dođite i započnite s radom",
    },
  ];

  const faqs = [
    {
      q: "Koliko unaprijed moram rezervirati?",
      a: "Preporučujemo rezervaciju barem 24 sata unaprijed kako bismo osigurali dostupnost, ali često možemo prihvatiti i rezervacije za isti dan ovisno o zauzetosti.",
    },
    {
      q: "Mogu li produžiti rezervaciju?",
      a: "Da, možete produžiti rezervaciju na licu mjesta ili nas kontaktirati ako je prostor dostupan. Cijena ostaje ista - 60€ po dodatnom danu.",
    },
    {
      q: "Što ako trebam otkazati rezervaciju?",
      a: "Otkazivanja su moguća uz obavijest najmanje 24 sata unaprijed bez dodatnih troškova. Za otkazivanja u kraćem roku možemo naplatiti 50% iznosa.",
    },
    {
      q: "Da li je parking uključen?",
      a: "Parking je dostupan uz dodatnu naknadu ili možete koristiti javna parkirališta u blizini. Javite nam unaprijed ako trebate parkirno mjesto.",
    },
    {
      q: "Mogu li koristiti sobe za sastanke?",
      a: "Da, kao korisnik dnevnog najma imate popust na najam soba za sastanke ako vam zatreba prostor za klijente.",
    },
    {
      q: "Koje su dodatne mogućnosti uz dnevni najam?",
      a: "Dostupni su: topli i hladni napitci, catering, printanje.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={dnevniImage}
            alt="Dnevni najam ureda Zagreb"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </motion.div>

        <div className="relative z-10 w-[min(92%,1800px)] mx-auto text-left">
          <Breadcrumbs
            variant="dark"
            className="mb-6"
            items={[{ name: "Naslovna", href: "/" }, { name: "Dnevni najam ureda" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Dnevni Najam Ureda
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Privatni ured kada vam{" "}
            <span className="font-editorial italic font-medium">treba</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl">
            Fleksibilan najam bez dugoročnih obveza - idealno za projektni rad
            i privremene potrebe
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("bookOffice")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all active:scale-[0.98] flex items-center gap-2">
                Rezerviraj sada
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 60€</span>
              <span className="text-lg text-white/70">/ dan</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/50 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Prednosti
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Sve što trebate za produktivan dan
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Potpuno opremljen prostor spreman za vaš tim
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
            {features.map((feature) => (
              <div key={feature.title}>
                <div className="flex items-center gap-3 mb-1.5">
                  <feature.icon
                    className="w-5 h-5 text-gray-500"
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
      </section>

      {/* Use Cases Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Primjene
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Idealno za razne situacije
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Dnevni najam ureda savršen je za mnoge poslovne scenarije
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {useCases.map((useCase) => (
              <div key={useCase.title}>
                <h3 className="font-semibold text-gray-900 mb-1.5">
                  {useCase.title}
                </h3>
                <p className="text-gray-500">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Sve uključeno
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Sve uključeno u cijenu
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Bez skrivenih troškova - sve što trebate za produktivan radni dan
            </p>
          </div>

          <ul className="grid md:grid-cols-2 gap-x-16">
            {included.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-4 border-t border-gray-200 py-4"
              >
                <FaCheck
                  className="w-3.5 h-3.5 text-gray-500 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full-bleed photo moment */}
      <section className="bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[60vh] overflow-hidden"
        >
          <Image
            src={dnevniImage}
            alt="Office space"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
            <div className="w-[min(92%,1800px)] mx-auto">
              <div className="mb-4 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                  <MdEventAvailable
                    className="inline w-4 h-4 mr-2 align-[-2px]"
                    aria-hidden="true"
                  />
                  Dostupno danas
                </span>
                <span className="h-px w-16 bg-white/30" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold max-w-2xl">
                Rezerviraj odmah
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Usporedba
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Zašto dnevni najam?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Fleksibilnost bez kompromisa
            </p>
          </div>

          <div className="grid md:grid-cols-2 border-t border-gray-200 pt-12 md:pt-16">
            <div className="md:pr-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Dnevni najam
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <span className="text-gray-700">
                    Plaćate samo dane koje koristite
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <span className="text-gray-700">Bez dugoročnih obveza</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <span className="text-gray-700">
                    Rezervacija 24h unaprijed
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <span className="text-gray-700">
                    Fleksibilno otkazivanje
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-12 md:mt-0 md:border-l border-gray-200 md:pl-12">
              <h3 className="text-2xl font-bold text-gray-500 mb-6">
                Dugoročni najam
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">
                    ✗ Minimalno 1 mjesec obveze
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">✗ Plaćate cijeli mjesec</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">✗ Ugovor potreban</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-500">✗ Otkazni rok</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Rezervacija
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Kako funkcionira rezervacija?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Jednostavno i brzo do vašeg ureda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-x-12 gap-y-10 border-t border-gray-200 pt-12 md:pt-16">
            {steps.map((item) => (
              <div key={item.step}>
                <div className="text-6xl md:text-7xl font-light tracking-tight text-gray-300 tabular-nums">
                  {item.step}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0F1216]">
        <div className="w-[min(92%,1800px)] mx-auto py-28">
          <div className="grid lg:grid-cols-[3fr_2fr] gap-16 lg:gap-24 items-start">
            <div>
              <div className="mb-6 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">
                  Kontakt
                </span>
                <span className="h-px flex-1 bg-white/15" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Trebate ured{" "}
                <span className="font-editorial italic font-medium">danas</span>?
              </h2>

              <p className="mt-6 text-lg text-white/60 max-w-xl">
                Provjerite dostupnost i rezervirajte u nekoliko klikova
              </p>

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
            </div>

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

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Česta pitanja
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Često postavljana{" "}
              <span className="font-editorial italic font-medium">pitanja</span>
            </h2>
            <div>
              <JsonLd
                data={faqPageJsonLd(
                  faqs.map((faq) => ({ question: faq.q, answer: faq.a }))
                )}
              />
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border-t border-gray-200 last:border-b py-7"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-gray-500 leading-relaxed max-w-3xl">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <RelatedServices current="dailyRent" />
    </>
  );
};

export default DailyRentalPage;
