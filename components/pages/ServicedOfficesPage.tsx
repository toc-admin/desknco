"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { BsArrowRight, BsTelephone, BsWifi, BsCupHot } from "react-icons/bs";
import { FaCheck, FaEnvelopeOpenText } from "react-icons/fa";
import {
  MdOutlineChair,
  MdOutlineBolt,
  MdOutlineCleaningServices,
  MdOutlineDirectionsBike,
  MdOutlineMeetingRoom,
} from "react-icons/md";
import FaqComponent, { type FaqItem } from "@/components/FaqComponent";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import heroImage from "@/assets/images/office.webp";
import receptionImage from "@/assets/images/reception.webp";
import officeDetailImage from "@/assets/images/dnc-05.webp";
import clubImage from "@/assets/images/dnc-13.webp";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type IncludedItem = {
  icon: IconType;
  title: string;
  description: string;
};

type Plan = {
  size: string;
  price: string;
  ideal: string;
};

type CompareRow = {
  label: string;
  serviced: string;
  classic: string;
};

const ServicedOfficesPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "serviced_offices_cta",
    });
  };

  const included: IncludedItem[] = [
    {
      icon: MdOutlineChair,
      title: "Haworth namještaj",
      description:
        "Ergonomske stolice i radni stolovi premium kvalitete — ured je spreman od prvog dana",
    },
    {
      icon: MdOutlineBolt,
      title: "Sve režije uključene",
      description:
        "Struja, grijanje, hlađenje i voda — bez zasebnih ugovora i bez iznenađenja na kraju mjeseca",
    },
    {
      icon: MdOutlineCleaningServices,
      title: "Redovito čišćenje",
      description:
        "Profesionalno čišćenje ureda i zajedničkih prostora uključeno u cijenu",
    },
    {
      icon: BsWifi,
      title: "1 Gbps internet",
      description:
        "Simetrična optička veza i stabilan Wi-Fi u cijelom prostoru, bez doplate",
    },
    {
      icon: FaEnvelopeOpenText,
      title: "Recepcija i prijem pošte",
      description:
        "Naš tim dočekuje vaše klijente i zaprima poštu i pakete dok ste na sastanku",
    },
    {
      icon: BsCupHot,
      title: "Čajne kuhinje",
      description:
        "Potpuno opremljene kuhinje s kavom i čajem na svakoj etaži zgrade",
    },
    {
      icon: MdOutlineDirectionsBike,
      title: "Tuševi i spremište bicikala",
      description:
        "Dođite biciklom ili trčeći na posao — tuševi i sigurno spremište su tu",
    },
    {
      icon: MdOutlineMeetingRoom,
      title: "Popust na sobe za sastanke",
      description:
        "Stanari imaju povlaštene cijene za sve opremljene sobe za sastanke",
    },
  ];

  const compareRows: CompareRow[] = [
    {
      label: "Vrijeme useljenja",
      serviced: "Odmah — ured je opremljen i spreman za rad",
      classic: "2–6 mjeseci adaptacije, opremanja i priključaka",
    },
    {
      label: "Početni trošak",
      serviced: "Samo polog i prva mjesečna rata",
      classic: "Namještaj, IT infrastruktura i uređenje — često 10.000+ €",
    },
    {
      label: "Fleksibilnost",
      serviced: "Fleksibilni ugovori, prostor raste s timom",
      classic: "Višegodišnji ugovori s teškim izlaznim klauzulama",
    },
    {
      label: "Skriveni troškovi",
      serviced: "Nema ih — jedna mjesečna cijena pokriva sve",
      classic: "Režije, čišćenje, održavanje, internet — svaki trošak zasebno",
    },
  ];

  const plans: Plan[] = [
    {
      size: "1–2 osobe",
      price: "od 560",
      ideal: "Idealno za pojedinca ili manji tim",
    },
    {
      size: "4–7 osoba",
      price: "od 1.080",
      ideal: "Savršeno za rastuće tvrtke",
    },
    {
      size: "7+ osoba",
      price: "Kontakt",
      ideal: "Prilagođene opcije za veće timove",
    },
  ];

  const faqs: FaqItem[] = [
    {
      id: 1,
      question: "Što je sve uključeno u cijenu servisiranog ureda?",
      answer:
        "Jedna mjesečna cijena pokriva potpuno opremljen ured s Haworth namještajem, sve režijske troškove, redovito čišćenje, internet brzine 1 Gbps, recepciju s prijemom pošte, čajne kuhinje, tuševe i spremište bicikala te popust na sobe za sastanke. Nema skrivenih stavki ni doplata.",
    },
    {
      id: 2,
      question: "Koliko traje minimalni ugovor?",
      answer:
        "Minimalno trajanje najma je samo 1 mjesec. Većina klijenata ostaje dugoročno, ali kratki minimalni rok znači da ne preuzimate rizik — ured testirate u stvarnim uvjetima, bez višegodišnje obveze.",
    },
    {
      id: 3,
      question: "Mogu li povećati ured kad moj tim naraste?",
      answer:
        "Da, to je jedna od najvećih prednosti servisiranog ureda. S 55 privatnih ureda različitih veličina u zgradi, prelazak u veći prostor obično organiziramo unutar istog mjeseca — bez selidbe na novu adresu i bez prekida rada.",
    },
    {
      id: 4,
      question: "Postoji li parking za stanare?",
      answer:
        "Da, u sklopu objekta nalazi se privatni parking za naše stanare, a za bicikliste smo osigurali sigurno spremište bicikala i tuševe.",
    },
    {
      id: 5,
      question: "Kako izgleda useljenje u servisirani ured?",
      answer:
        "Nakon potpisa ugovora dobivate ključeve i kartice za pristup 0-24. Ured je već opremljen namještajem, internet radi, a recepcija je upoznata s vašim timom. Realno — donesete laptope i počnete raditi isti dan.",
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
            src={heroImage}
            alt="Servisirani uredi Zagreb - Desk&Co u zgradi TOZ-a"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75"></div>
        </motion.div>

        <div className="relative z-10 w-[min(92%,1800px)] mx-auto text-left">
          <Breadcrumbs
            variant="dark"
            className="mb-6"
            items={[{ name: "Naslovna", href: "/" }, { name: "Servisirani uredi" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Flex Office · Zgrada TOZ-a
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.05]">
            Servisirani uredi u{" "}
            <span className="font-editorial italic font-medium">Zagrebu</span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-9 max-w-xl">
            Potpuno opremljen ured sa svime uključenim u jednu mjesečnu cijenu
            — namještaj, režije, čišćenje, internet i recepcija. Useljenje
            odmah.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("bookTour")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 active:scale-[0.98] transition-all duration-300 flex items-center gap-2">
                Rezerviraj obilazak
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 560 €</span>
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

      {/* What is a serviced office */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Flex Office
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                Što znači servisirani ured?
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed max-w-2xl">
                <p>
                  Servisirani ured (flex office) potpuno je opremljen ured koji
                  unajmljujete kao gotovu uslugu: namještaj, internet, režije,
                  čišćenje i recepcija već su uključeni u jednu mjesečnu
                  cijenu. Umjesto da mjesecima pripremate prostor, dobivate
                  opremljeni ured u koji se useljavate odmah — s vlastitim
                  ključem, privatnim prostorom i svime što tim treba za rad od
                  prvog dana.
                </p>
                <p>
                  Razlika u odnosu na klasični najam je suštinska. Kod
                  klasičnog najma potpisujete višegodišnji ugovor za prazan
                  prostor, zatim sami ugovarate struju, internet i čišćenje,
                  kupujete namještaj i opremu te čekate mjesece dok ured ne
                  postane upotrebljiv. Kod servisiranog ureda nema CAPEX-a —
                  nema početnog ulaganja u opremanje, nema zasebnih ugovora o
                  režijama i nema skrivenih troškova. Jedan ugovor, jedna
                  cijena, jedan račun mjesečno.
                </p>
                <p>
                  Najam ureda sve uključeno posebno ima smisla za tvrtke koje
                  rastu: kad tim naraste, jednostavno prelazite u veći ured
                  unutar iste zgrade. Ako planirate ostati dulje i tražite
                  stabilnost, pogledajte i naš{" "}
                  <Link
                    href={route("longTerm")}
                    className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                  >
                    dugoročni najam ureda
                  </Link>
                  , a timovima kojima privatni prostor još nije potreban često
                  je bolji izbor{" "}
                  <Link
                    href={route("coworking")}
                    className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                  >
                    coworking u Zagrebu
                  </Link>
                  .
                </p>
                <p>
                  Servisirani uredi u Zagrebu kakve nudi Desk&Co idealni su za
                  startupe koji ne žele vezati kapital, međunarodne tvrtke koje
                  otvaraju lokalni tim, agencije koje trebaju reprezentativan
                  prostor za klijente i sve kojima je vrijeme useljenja
                  presudno. A ako vam treba samo poslovna adresa bez fizičkog
                  prostora, tu je{" "}
                  <Link
                    href={route("virtualOffice")}
                    className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
                  >
                    virtualni ured
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="col-span-2"
              >
                <div className="relative h-72 rounded-sm overflow-hidden">
                  <Image
                    src={receptionImage}
                    alt="Recepcija Desk&Co servisiranih ureda"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Recepcija Desk&Co — prijem klijenata i pošte
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                  <Image
                    src={officeDetailImage}
                    alt="Opremljeni ured u Desk&Co"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">Opremljeni ured</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                  <Image
                    src={clubImage}
                    alt="Zajednički prostori zgrade TOZ-a"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Zajednički prostori zgrade TOZ-a
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* All included grid */}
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
              Sve uključeno u jednu cijenu
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Opremljeni ured bez skrivenih troškova — ovo dobivate standardno,
              svaki mjesec
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
            {included.map((item) => (
              <div key={item.title}>
                <div className="flex items-center gap-3 mb-1.5">
                  <item.icon
                    className="w-5 h-5 text-gray-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                </div>
                <p className="text-gray-500 pl-8">{item.description}</p>
              </div>
            ))}
          </div>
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
            src={heroImage}
            alt="Servisirani uredi u zgradi TOZ-a"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
            <div className="w-[min(92%,1800px)] mx-auto">
              <div className="mb-4 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                  Prostor
                </span>
                <span className="h-px w-16 bg-white/30" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold max-w-2xl">
                Servisirani uredi u zgradi TOZ-a — useljenje odmah
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Serviced vs classic comparison */}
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
              Servisirani ured vs klasični najam
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Usporedba koja najbolje objašnjava zašto tvrtke sve češće biraju
              flex office model
            </p>
          </div>

          <div>
            {compareRows.map((row) => (
              <div
                key={row.label}
                className="grid md:grid-cols-[200px_1fr_1fr] gap-4 md:gap-12 border-t border-gray-200 last:border-b py-8"
              >
                <p className="font-semibold text-gray-900 text-lg">
                  {row.label}
                </p>
                <div className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-1">
                      Servisirani ured
                    </p>
                    <p className="text-gray-700">{row.serviced}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span
                    className="text-gray-500 text-sm font-bold mt-0.5"
                    aria-hidden="true"
                  >
                    ×
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-1">
                      Klasični najam
                    </p>
                    <p className="text-gray-500">{row.classic}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mt-12 md:mt-16">
            Kad se zbroje svi troškovi — opremanje, režije, čišćenje,
            internet, održavanje i vrijeme koje tim izgubi na administraciju —
            servisirani ured u pravilu izlazi povoljnije od klasičnog najma za
            timove do desetak ljudi. A najveća razlika nije u eurima, nego u
            riziku: opremljeni ured s ugovorom od mjesec dana možete otkazati
            ili povećati kako posao raste, dok vas klasični najam veže godinama
            bez obzira na to što se dogodi s planovima.
          </p>
        </div>
      </section>

      {/* Pricing */}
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
              Cjenik servisiranih ureda
            </h2>
            <p className="text-lg text-gray-500 md:max-w-md md:text-right">
              Jedna mjesečna cijena za sve — bez režija, bez opremanja, bez
              iznenađenja. Treba vam prostor za klijente? Stanari imaju popust
              na{" "}
              <Link
                href={route("meetingRooms")}
                className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
              >
                sobe za sastanke
              </Link>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 border-t border-gray-200">
            {plans.map((plan, index) => (
              <div
                key={plan.size}
                className={`flex flex-col px-0 md:px-10 py-10 md:py-12 border-b md:border-b-0 border-gray-200 ${
                  index > 0 ? "md:border-l" : "md:pl-0"
                } ${index === 1 ? "bg-gray-50 md:px-10 px-6" : ""}`}
              >
                <p
                  className={`text-[11px] uppercase tracking-[0.18em] mb-4 ${
                    index === 1 ? "text-gray-500" : "invisible"
                  }`}
                  aria-hidden={index !== 1}
                >
                  Najpopularnije
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.size}
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl md:text-5xl font-bold text-gray-900">
                    {plan.price === "Kontakt" ? plan.price : `${plan.price} €`}
                  </span>
                  {plan.price !== "Kontakt" && (
                    <span className="text-sm text-gray-500">/ mj</span>
                  )}
                </div>
                <p className="text-gray-500 mb-8">{plan.ideal}</p>
                <div className="mt-auto">
                  <Link
                    href={route("bookTour")}
                    className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold text-sm active:scale-[0.98] transition-all ${
                      index === 1
                        ? "bg-black text-white hover:bg-gray-800"
                        : "border border-gray-300 text-gray-900 hover:border-gray-900"
                    }`}
                  >
                    {plan.price === "Kontakt"
                      ? "Kontaktirajte nas"
                      : "Rezervirajte obilazak"}
                  </Link>
                </div>
              </div>
            ))}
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
          <JsonLd
            data={faqPageJsonLd(
              faqs.map((faq) => ({
                question: faq.question,
                answer: faq.answer ?? "",
              }))
            )}
          />
          <FaqComponent
            title="Često postavljana pitanja o servisiranim uredima"
            faqs={faqs}
          />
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
                Uselite u svoj novi{" "}
                <span className="font-editorial italic font-medium">ured</span>{" "}
                ovaj mjesec
              </h2>

              <p className="mt-6 text-lg text-white/60 max-w-xl">
                Rezervirajte besplatan obilazak i uvjerite se zašto tvrtke
                biraju servisirane urede u zgradi TOZ-a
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
      <RelatedServices current="servicedOffices" />
    </>
  );
};

export default ServicedOfficesPage;
