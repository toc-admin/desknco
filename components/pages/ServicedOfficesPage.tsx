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
import heroImage from "@/assets/images/office.webp";
import receptionImage from "@/assets/images/reception.webp";
import officeDetailImage from "@/assets/images/dnc-05.webp";
import clubImage from "@/assets/images/dnc-13.webp";
import ctaImage from "@/assets/images/ctaBackground.webp";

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

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-12 text-left">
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
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Što znači servisirani ured?
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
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

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative col-span-2 h-64 rounded-2xl overflow-hidden"
              >
                <Image
                  src={receptionImage}
                  alt="Recepcija Desk&Co servisiranih ureda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative h-48 rounded-2xl overflow-hidden"
              >
                <Image
                  src={officeDetailImage}
                  alt="Opremljeni ured u Desk&Co"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative h-48 rounded-2xl overflow-hidden"
              >
                <Image
                  src={clubImage}
                  alt="Zajednički prostori zgrade TOZ-a"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* All included grid */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sve uključeno u jednu cijenu
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Opremljeni ured bez skrivenih troškova — ovo dobivate standardno,
              svaki mjesec
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {included.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group bg-white rounded-2xl p-8 hover:shadow-lg transition-all"
              >
                <item.icon className="w-12 h-12 text-gray-900 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviced vs classic comparison */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Servisirani ured vs klasični najam
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Usporedba koja najbolje objašnjava zašto tvrtke sve češće biraju
              flex office model
            </p>
          </div>

          <div className="space-y-6">
            {compareRows.map((row, index) => (
              <div
                key={index}
                className="grid md:grid-cols-[200px_1fr_1fr] gap-4 md:gap-8 bg-gray-50 rounded-2xl p-6 md:p-8"
              >
                <p className="font-bold text-gray-900 text-lg">{row.label}</p>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                    <FaCheck className="w-3 h-3 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Servisirani ured
                    </p>
                    <p className="text-gray-700">{row.serviced}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-gray-500 text-xs font-bold">×</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Klasični najam
                    </p>
                    <p className="text-gray-700">{row.classic}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto text-center mt-12">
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
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Cjenik servisiranih ureda
            </h2>
            <p className="text-xl text-gray-600">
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

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 ${
                  index === 1
                    ? "ring-2 ring-black shadow-2xl transform md:scale-105"
                    : "shadow-lg"
                }`}
              >
                {index === 1 && (
                  <span className="inline-block px-4 py-1 bg-black text-white text-sm font-semibold rounded-full mb-4">
                    Najpopularnije
                  </span>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.size}
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-bold text-gray-900">
                    {plan.price === "Kontakt" ? plan.price : `${plan.price} €`}
                  </span>
                  {plan.price !== "Kontakt" && (
                    <span className="text-gray-500">/ mj</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-6">{plan.ideal}</p>
                <Link href={route("bookTour")} className="block">
                  <button
                    className={`w-full py-4 rounded-full font-semibold transition-all ${
                      index === 1
                        ? "bg-black text-white hover:bg-gray-800"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    {plan.price === "Kontakt"
                      ? "Kontaktirajte nas"
                      : "Rezervirajte obilazak"}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-white">
        <FaqComponent
          title="Često postavljana pitanja o servisiranim uredima"
          faqs={faqs}
        />
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={ctaImage}
            alt="Desk&Co Background"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Uselite u svoj novi ured ovaj mjesec
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Rezervirajte besplatan obilazak i uvjerite se zašto tvrtke biraju
            servisirane urede u zgradi TOZ-a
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

          <p className="mt-6 text-sm text-white/80">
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
        </div>
      </section>
    </>
  );
};

export default ServicedOfficesPage;
