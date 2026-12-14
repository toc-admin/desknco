"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { FaCheck, FaNetworkWired } from "react-icons/fa";
import { BsWifi, BsCup, BsArrowRight, BsTelephone } from "react-icons/bs";
import { MdOutlineMeetingRoom, MdEventAvailable } from "react-icons/md";
import { HiOutlineUserGroup, HiOutlineLightningBolt } from "react-icons/hi";
import { RiCommunityLine } from "react-icons/ri";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import businessClubImage from "@/assets/images/businessClub.webp";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type IconCard = {
  icon: IconType;
  title: string;
  description: string;
};

type MembershipTier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
};

const BusinessClubPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "business_club_cta",
    });
  };

  const benefits: IconCard[] = [
    {
      icon: MdEventAvailable,
      title: "Fleksibilan pristup",
      description: "Koristite prostor kada vam odgovara",
    },
    {
      icon: FaNetworkWired,
      title: "Networking",
      description: "Proširite svoju poslovnu mrežu",
    },
    {
      icon: MdOutlineMeetingRoom,
      title: "Popusti",
      description: "Povoljniji najam soba za sastanke",
    },
    {
      icon: BsCup,
      title: "Oprema",
      description: "Kava, čaj i kuhinja",
    },
  ];

  const included = [
    "Pristup coworking prostoru od 08:00 - 17:00",
    "Brzi internet (1 Gbps)",
    "Networking događaji i radionice",
    "Popusti na sobe za sastanke",
    "Kava i čaj",
    "Printer i skener",
  ];

  const perfectFor: IconCard[] = [
    {
      title: "Freelancere",
      description: "Profesionalan prostor umjesto kućnog ureda",
      icon: HiOutlineUserGroup,
    },
    {
      title: "Startupe",
      description: "Fleksibilan prostor koji raste s vama",
      icon: HiOutlineLightningBolt,
    },
    {
      title: "Digitalne nomade",
      description: "Stabilna baza dok putujete",
      icon: BsWifi,
    },
    {
      title: "Konzultante",
      description: "Profesionalan prostor za rad s klijentima",
      icon: MdOutlineMeetingRoom,
    },
    {
      title: "Remote radnike",
      description: "Promjena okruženja i networking",
      icon: RiCommunityLine,
    },
    {
      title: "Poduzetnike",
      description: "Zajednica i poslovne veze",
      icon: FaNetworkWired,
    },
  ];

  const membershipTiers: MembershipTier[] = [
    {
      name: "Flex",
      price: "110",
      period: "/ mjesečno",
      description: "Za povremene korisnike",
      features: [
        "Pristup radnim danima 8-17h",
        "Networking događaji",
        "Kava i čaj",
        "10% popust na sobe za sastanke",
      ],
      popular: false,
    },
  ];

  const events = [
    {
      title: "Networking večeri",
      description: "Neformalno druženje članova",
      frequency: "2x mjesečno",
    },
    {
      title: "Stručne radionice",
      description: "Marketing, prodaja, financije",
      frequency: "1x mjesečno",
    },
    {
      title: "Pitch evenings",
      description: "Prezentirajte svoj startup",
      frequency: "Kvartalno",
    },
    {
      title: "Guest speakers",
      description: "Iskusni poduzetnici dijele znanje",
      frequency: "Mjesečno",
    },
  ];

  const faqs = [
    {
      q: "Moram li rezervirati radno mjesto?",
      a: "Ne, membership vam daje fleksibilan pristup - dođite kada želite bez rezervacije. Mjesta su uvijek dostupna za članove.",
    },
    {
      q: "Mogu li dovesti goste?",
      a: "Da, članovi mogu povremeno dovesti goste uz prethodnu najavu na recepciji. Idealno za sastanke ili pokazivanje prostora potencijalnim partnerima.",
    },
    {
      q: "Koliko često se organiziraju networking eventi?",
      a: "Organiziramo najmanje 1-2 događaja mjesečno - od neformalnih networking večeri do stručnih radionica i predavanja.",
    },
    {
      q: "Je li membership uključuje pristup 0-24?",
      a: "Business Club je dostupan radnim danima od 8:00 do 17:00h. Za pristup 0-24, preporučujemo dugoročni najam privatnog ureda.",
    },
    {
      q: "Mogu li otkazati membership?",
      a: "Da, membership možete otkazati s otkaznim rokom od 30 dana. Nema skrivenih troškova ili penala.",
    },
    {
      q: "Što ako trebam privatan prostor za sastanak?",
      a: "Članovi Business Cluba imaju popuste na najam soba za sastanke.",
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
            src={businessClubImage}
            alt="Business Club Membership Zagreb"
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
            items={[{ name: "Naslovna", href: "/" }, { name: "Business Club membership" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Business Club Membership
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Više od radnog prostora - poslovna{" "}
            <span className="font-editorial italic font-medium">
              zajednica
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl">
            Ekskluzivan pristup coworking prostoru, networking događajima i
            zajednici poduzetnika
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("bookTour")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all active:scale-[0.98] flex items-center gap-2">
                Pridruži se
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 110€</span>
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
              Zašto Business Club?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Kombinirajte fleksibilnost, zajednicu i profesionalnost
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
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

      {/* Membership Tiers */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Članstvo
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Odaberite membership
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Fleksibilne opcije za različite potrebe
            </p>
          </div>

          {membershipTiers.map((tier) => (
            <div
              key={tier.name}
              className="grid md:grid-cols-[1fr_1fr] gap-10 md:gap-16 border-t border-gray-200 bg-gray-50 px-6 md:px-12 py-10 md:py-14"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-4">
                  {tier.name}
                </p>
                <p className="text-gray-500 mb-6">{tier.description}</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-4xl md:text-5xl font-bold text-gray-900">
                    {tier.price}€
                  </span>
                  <span className="text-sm text-gray-500">{tier.period}</span>
                </div>
                <Link
                  href={route("bookTour")}
                  className="group inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:bg-gray-800 active:scale-[0.98] transition-all"
                >
                  Pridruži se
                  <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <BsArrowRight aria-hidden="true" />
                  </span>
                </Link>
              </div>
              <ul className="md:border-l border-gray-200 md:pl-16 self-center">
                {tier.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-4 border-t first:border-t-0 border-gray-200 py-4"
                  >
                    <FaCheck
                      className="w-3.5 h-3.5 text-gray-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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
              Sve što trebate za uspješan rad
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Profesionalan prostor i oprema za produktivnost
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
            src={businessClubImage}
            alt="Business Club space"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
            <div className="w-[min(92%,1800px)] mx-auto">
              <div className="mb-4 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                  Aktivni članovi
                </span>
                <span className="h-px w-16 bg-white/30" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold max-w-2xl">
                50+
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Events Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Događaji
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Networking događaji
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Redoviti eventi za širenje poslovne mreže
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
            {events.map((event) => (
              <div key={event.title}>
                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="font-semibold text-gray-900">{event.title}</h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {event.frequency}
                  </span>
                </div>
                <p className="text-gray-500">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For Section */}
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
              Savršeno za
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Zajednica raznolikih profesionalaca i poduzetnika
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {perfectFor.map((item) => (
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
                Pridružite se{" "}
                <span className="font-editorial italic font-medium">
                  zajednici
                </span>
              </h2>

              <p className="mt-6 text-lg text-white/60 max-w-xl">
                Zakažite razgledavanje i upoznajte našu zajednicu
              </p>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href={route("bookTour")}
                  className="group inline-flex items-center gap-3 bg-white text-black rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] transition-all"
                >
                  Rezerviraj obilazak
                  <span className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <BsArrowRight aria-hidden="true" />
                  </span>
                </Link>
                <Link
                  href={route("contact")}
                  className="inline-flex items-center justify-center border border-white/40 text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300"
                >
                  Kontaktiraj nas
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
      <RelatedServices current="businessClub" />
    </>
  );
};

export default BusinessClubPage;
