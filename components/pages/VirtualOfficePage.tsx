"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { FaCheck, FaMapMarkerAlt, FaEnvelopeOpenText } from "react-icons/fa";
import { BsArrowRight, BsTelephone } from "react-icons/bs";
import { MdOutlineMeetingRoom } from "react-icons/md";
import virtualImage from "@/assets/images/reception.webp";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type Benefit = {
  icon: IconType;
  title: string;
  description: string;
};

type Plan = {
  name: string;
  price: string;
  features: string[];
  popular: boolean;
};

const VirtualOfficePage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "virtual_office_cta",
    });
  };

  const trackEmailClick = () => {
    window.dataLayer?.push({
      event: "email_click",
      location: "virtual_office",
    });
  };

  const benefits: Benefit[] = [
    {
      icon: FaMapMarkerAlt,
      title: "Poslovna adresa",
      description: "Poslovna adresa u zapadnom dijelu Zagreba",
    },
    {
      icon: FaEnvelopeOpenText,
      title: "Upravljanje poštom",
      description: "Primanje, skeniranje i prosljeđivanje vaše poslovne pošte",
    },
    {
      icon: MdOutlineMeetingRoom,
      title: "Sobe za sastanke",
      description: "Popust na najam soba za sastanke kada trebate prostor",
    },
  ];

  const included = [
    "Poslovna adresa u Desk&Co",
    "Primanje i prosljeđivanje pošte",
    "Recepcija i concierge usluge",
    "Popusti na sobe za sastanke",
  ];

  const idealFor = [
    {
      title: "Startupe",
      description: "Profesionalna adresa bez visokih troškova ureda",
    },
    {
      title: "Remote timove",
      description: "Poslovna prisutnost bez fizičkog prostora",
    },
    {
      title: "Freelancere",
      description: "Odvojite privatnu od poslovne adrese",
    },
    {
      title: "Međunarodne tvrtke",
      description: "Lokalna prisutnost u Hrvatskoj",
    },
    {
      title: "Digitalne nomade",
      description: "Stabilna baza dok putujete",
    },
    {
      title: "Konzultante",
      description: "Profesionalna reputacija s prestižnom adresom",
    },
  ];

  const plans: Plan[] = [
    {
      name: "Basic",
      price: "55",
      features: [
        "Poslovna adresa",
        "Primanje pošte",
        "Opcija prosljeđivanja pošte",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "85",
      features: [
        "Sve iz Basic paketa",
        "Opcija prosljeđivanja pošte",
        "10% popusta na sobe za sastanke",
      ],
      popular: true,
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Odaberite paket",
      description: "Kontaktirajte nas i odaberite paket koji vam odgovara",
    },
    {
      step: "02",
      title: "Potpišite ugovor",
      description: "Brza online procedura - sve riješeno za nekoliko minuta",
    },
    {
      step: "03",
      title: "Počnite koristiti",
      description:
        "Vaša adresa je aktivna za 24h - odmah možete registrirati tvrtku",
    },
  ];

  const faqs = [
    {
      q: "Kako funkcionira primanje pošte?",
      a: "Za vas primamo svu poštu i pakete. Obavijestimo vas o svakom primitku a vi birate hoćete li poštu preusmjeriti na drugu adresu ili ćete ju osobno doći pokupiti. Trošak preusmjeravanja pošte plaćate prema cjeniku pružatelja usluge.",
    },
    {
      q: "Imam li popust na sobe za sastanke?",
      a: "Da, korisnici virtualnog ureda imaju posebne popuste na najam soba za sastanke kada im zatreba fizički prostor za klijente ili tim.",
    },
    {
      q: "Koliko brzo mogu početi koristiti uslugu?",
      a: "Vaša poslovna adresa može biti aktivna u roku od 24 sata nakon potpisa ugovora i plaćanja prve mjesečne rate.",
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
            src={virtualImage}
            alt="Virtualni ured Zagreb"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </motion.div>

        <div className="relative z-10 w-[min(92%,1800px)] mx-auto text-left">
          <Breadcrumbs
            variant="dark"
            className="mb-6"
            items={[{ name: "Naslovna", href: "/" }, { name: "Virtualni ured" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Virtualni Ured
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Poslovna prisutnost bez fizičkog{" "}
            <span className="font-editorial italic font-medium">ureda</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl">
            Poslovna adresa i profesionalna podrška na zapadu Zagreba
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("contact")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all active:scale-[0.98] flex items-center gap-2">
                Pošalji upit
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 55€</span>
              <span className="text-lg text-white/70">/ mjesečno</span>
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

      {/* Benefits Section */}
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
              Sve prednosti fizičkog ureda, bez troškova
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Profesionalna prisutnost koja raste s vašim biznisom
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {benefits.map((benefit) => (
              <div key={benefit.title}>
                <div className="flex items-center gap-3 mb-1.5">
                  <benefit.icon
                    className="w-5 h-5 text-gray-500"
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
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Cjenik
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Odaberite paket za vaše potrebe
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Fleksibilni planovi za svaki obujam poslovanja
            </p>
          </div>

          <div className="grid md:grid-cols-2 border-t border-gray-200">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`flex flex-col py-10 md:py-12 border-b md:border-b-0 border-gray-200 ${
                  index > 0 ? "md:border-l md:pl-12 px-6 md:pr-12" : "md:pr-12"
                } ${plan.popular ? "bg-gray-50 px-6 md:px-12" : ""}`}
              >
                <p
                  className={`text-[11px] uppercase tracking-[0.18em] mb-4 ${
                    plan.popular ? "text-gray-500" : "invisible"
                  }`}
                  aria-hidden={!plan.popular}
                >
                  Najpopularnije
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-4xl md:text-5xl font-bold text-gray-900">
                    {plan.price === "Kontakt" ? plan.price : `${plan.price}€`}
                  </span>
                  {plan.price !== "Kontakt" && (
                    <span className="text-sm text-gray-500">/ mj</span>
                  )}
                </div>
                <ul className="space-y-3 mb-10">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FaCheck
                        className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Link
                    href={route("contact")}
                    className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-sm active:scale-[0.98] transition-all ${
                      plan.popular
                        ? "bg-black text-white hover:bg-gray-800"
                        : "border border-gray-300 text-gray-900 hover:border-gray-900"
                    }`}
                  >
                    {plan.price === "Kontakt"
                      ? "Kontaktirajte nas"
                      : "Počni odmah"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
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
              Što dobivate s virtualnim uredom?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Sve potrebno za profesionalnu poslovnu prisutnost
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
            src={virtualImage}
            alt="Virtual office reception"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
            <div className="w-[min(92%,1800px)] mx-auto">
              <div className="mb-4 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                  TOZ Building
                </span>
                <span className="h-px w-16 bg-white/30" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold max-w-2xl">
                Poljačka 56, Zagreb
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Ideal For Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Za koga
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Idealno za
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Virtualni ured savršen je za razne vrste poslovanja
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {idealFor.map((item) => (
              <div key={item.title}>
                <h3 className="font-semibold text-gray-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Kako funkcionira
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Kako usluga funkcionira?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Od upita do poslovne adrese u 3 jednostavna koraka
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
                Započnite s virtualnim{" "}
                <span className="font-editorial italic font-medium">
                  uredom
                </span>{" "}
                danas
              </h2>

              <p className="mt-6 text-lg text-white/60 max-w-xl">
                Prestižna poslovna adresa dostupna za 24 sata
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

              <p className="mt-3 text-sm text-white/60">
                Pošalji upit na{" "}
                <a
                  href="mailto:recepcija@desknco.com"
                  onClick={trackEmailClick}
                  className="text-white/80 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors"
                >
                  recepcija@desknco.com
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

      {/* FAQ */}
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
      <RelatedServices current="virtualOffice" />
    </>
  );
};

export default VirtualOfficePage;
