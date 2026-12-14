"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { BsWifi, BsDisplay, BsArrowRight, BsTelephone } from "react-icons/bs";
import { FaCheck, FaCoffee } from "react-icons/fa";
import { TbPresentation } from "react-icons/tb";
import sobeImage from "@/assets/images/meetingRoom.webp";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type Equipment = {
  icon: IconType;
  title: string;
  description: string;
};

const MeetingRoomsInfoPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "meeting_rooms_cta",
    });
  };

  const equipment: Equipment[] = [
    {
      icon: BsDisplay,
      title: "Full HD ekran",
      description: "Prezentacije u visokoj rezoluciji",
    },
    {
      icon: TbPresentation,
      title: "Bijela ploča",
      description: "Za brainstorming sesije",
    },
    {
      icon: FaCoffee,
      title: "Catering",
      description: "Kava, voda i grickalice",
    },
    {
      icon: BsWifi,
      title: "1 Gbps Internet",
      description: "Video pozivi bez problema",
    },
  ];

  const included = [
    "Full HD ekran i bijela ploča",
    "Recepcija dočekuje vaše goste",
    "Brzi internet (1 Gbps)",
    "Parking dostupan uz najavu",
  ];

  const useCases = [
    {
      title: "Poslovni sastanci",
      description: "Impresionrajte klijente profesionalnim prostorom",
      duration: "1-4h",
    },
    {
      title: "Prezentacije",
      description: "Full HD ekran za efektne prezentacije",
      duration: "2-3h",
    },
    {
      title: "Video konferencije",
      description: "Stabilna veza i odlična akustika",
      duration: "1-2h",
    },
    {
      title: "Workshop sesije",
      description: "Prostor za kreativne timske aktivnosti",
      duration: "4-8h",
    },
    {
      title: "Intervjui",
      description: "Privatnost i profesionalnost",
      duration: "1-2h",
    },
    {
      title: "Team meetings",
      description: "Timski sastanci do 8 osoba",
      duration: "1-3h",
    },
  ];

  // Featured meeting room
  const meetingRoom = {
    name: "Meeting Room Penkala",
    capacity: "Do 8 osoba",
    size: "25m²",
    hours: "8:30 - 16:30h",
    price: "40€",
    image: sobeImage,
  };

  const steps = [
    {
      step: "01",
      title: "Odaberite termin",
      description: "Rezervirajte online ili nas kontaktirajte direktno",
    },
    {
      step: "02",
      title: "Potvrdimo dostupnost",
      description: "Javit ćemo vam se u roku od nekoliko sati",
    },
    {
      step: "03",
      title: "Dođite i održite sastanak",
      description: "Sve je spremno - recepcija će dočekati vaše goste",
    },
  ];

  const faqs = [
    {
      q: "Koliko košta najam sobe za sastanke?",
      a: "Naša soba za sastanke košta 40€ po satu. Cijena uključuje kompletnu opremu, internet i recepciju.",
    },
    {
      q: "Koliko unaprijed moram rezervirati?",
      a: "Preporučujemo rezervaciju barem dan unaprijed, ali često možemo prihvatiti i rezervacije za isti dan ovisno o dostupnosti.",
    },
    {
      q: "Koje je pravilo otkazivanja?",
      a: "Otkazivanja su moguća bez troškova uz obavijest najmanje 24 sata unaprijed.",
    },
    {
      q: "Mogu li naručiti catering?",
      a: "Da, nudimo opcionalnu catering uslugu - od kave i vode do kompletnih zalogaja. Potrebna potvrda rezervacije i cateringa 4 dana unaprijed.",
    },
    {
      q: "Je li parking dostupan?",
      a: "Da, parking je dostupan u sklopu objekta uz prethodnu najavu. Javna parkirališta su također u neposrednoj blizini.",
    },
    {
      q: "Koliki je kapacitet sobe?",
      a: "Soba je dizajnirana za do 8 osoba, što je idealno za većinu poslovnih sastanaka i prezentacija.",
    },
    {
      q: "Mogu li rezervirati sobu za sastanke van radnog vremena?",
      a: "Moguća je rezervacija van radnog vremena i vikendom, za sve detalje pošaljite nam mail na recepcija@desknco.com",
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
            src={sobeImage}
            alt="Sobe za sastanke Zagreb"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50"></div>
        </motion.div>

        <div className="relative z-10 w-[min(92%,1800px)] mx-auto text-left">
          <Breadcrumbs
            variant="dark"
            className="mb-6"
            items={[{ name: "Naslovna", href: "/" }, { name: "Sobe za sastanke" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Sobe za Sastanke
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Odradite sastanak s{" "}
            <span className="font-editorial italic font-medium">lakoćom</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl">
            Potpuno opremljena soba za sastanke do 8 osoba na zapadu Zagreba
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("bookMeetingRoom")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all active:scale-[0.98] flex items-center gap-2">
                Rezerviraj sada
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">40€</span>
              <span className="text-lg text-white/70">/ sat</span>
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

      {/* Meeting Room Showcase — 50/50 full-bleed split */}
      <section className="bg-white">
        <div className="grid lg:grid-cols-2">
          {/* Left — full-bleed image to the screen edge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[55vh] lg:h-[80vh] overflow-hidden"
          >
            <Image
              src={meetingRoom.image}
              alt={meetingRoom.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute left-6 bottom-6 md:left-10 md:bottom-10">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                Dostupno danas
              </p>
              <p className="mt-1 text-white text-lg font-semibold">
                {meetingRoom.name}
              </p>
            </div>
          </motion.div>

          {/* Right — text column */}
          <div className="flex items-center px-6 py-16 md:py-20 lg:py-24">
            <div className="max-w-xl mx-auto w-full">
              <div className="mb-6 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                  Ponuda
                </span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Naša soba za{" "}
                <span className="font-editorial italic font-medium">
                  sastanke
                </span>
              </h2>
              <p className="text-lg text-gray-500 mb-10">
                Profesionalan prostor za sve vaše poslovne potrebe
              </p>

              {/* Quick stats — typographic grid */}
              <div className="grid grid-cols-2 gap-x-10 gap-y-8 border-t border-gray-200 pt-8 mb-10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                    Kapacitet
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {meetingRoom.capacity}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                    Veličina
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {meetingRoom.size}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                    Radno vrijeme
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {meetingRoom.hours}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                    po satu
                  </p>
                  <p className="mt-1 text-4xl md:text-5xl font-bold text-gray-900">
                    {meetingRoom.price}
                  </p>
                </div>
              </div>

              <Link
                href={route("meetingRooms")}
                className="group inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:bg-gray-800 active:scale-[0.98] transition-all"
              >
                Rezerviraj termin
                <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <BsArrowRight aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Oprema
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Sve što trebate za uspješan sastanak
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Potpuno opremljena za profesionalne sastanke
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
            {equipment.map((item) => (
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

      {/* What's Included */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Sve uključeno
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sve uključeno u cijenu
              </h2>
              <p className="text-lg text-gray-500 mb-10 max-w-xl">
                Bez skrivenih troškova - sve potrebno za savršen sastanak
              </p>
              <ul>
                {included.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-4 border-t border-gray-200 last:border-b py-4"
                  >
                    <FaCheck
                      className="w-3.5 h-3.5 text-gray-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-l border-gray-200 pl-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-2">
                  💡 Dodatne mogućnosti
                </p>
                <p className="text-gray-700 max-w-xl">
                  Organizacija cateringa, topli i hladni napitci, korištenje
                  printera i rezervacija smještaja za goste.
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <Image
                  src={sobeImage}
                  alt="Meeting room interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="mt-3 text-sm text-gray-500">
                Meeting Room Penkala — do 8 osoba
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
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
              Idealno za različite potrebe
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Prostor za sve vrste poslovnih sastanaka
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {useCases.map((useCase) => (
              <div key={useCase.title}>
                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="font-semibold text-gray-900">
                    {useCase.title}
                  </h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {useCase.duration}
                  </span>
                </div>
                <p className="text-gray-500">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process */}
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
              Jednostavna rezervacija
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Od rezervacije do sastanka u 3 koraka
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
                Rezervirajte sobu za{" "}
                <span className="font-editorial italic font-medium">
                  sastanak
                </span>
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
      <RelatedServices current="meetingRooms" />
    </>
  );
};

export default MeetingRoomsInfoPage;
