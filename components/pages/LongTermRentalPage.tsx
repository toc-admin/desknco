"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { AiOutlineCar } from "react-icons/ai";
import { HiOutlineUserGroup } from "react-icons/hi";
import { BsWifi, BsClock, BsArrowRight, BsTelephone } from "react-icons/bs";
import { FaCheck } from "react-icons/fa";
import heroImage from "@/assets/images/longTermRent.webp";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import dugorocniImage from "@/assets/images/longTerm.webp";
import officeImage1 from "@/assets/images/heroImage.webp";
import officeImage2 from "@/assets/images/dayRent.webp";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type Feature = {
  icon: IconType;
  title: string;
  description: string;
};

type Plan = {
  size: string;
  price: string;
  space: string;
  ideal: string;
};

const LongTermRentalPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({ event: "phone_click", location: "long_term_cta" });
  };

  const features: Feature[] = [
    {
      icon: BsClock,
      title: "Pristup 0-24h",
      description: "Radite kad god vam odgovara, bez ograničenja",
    },
    {
      icon: BsWifi,
      title: "1 Gbps Internet",
      description: "Brza i stabilna veza za sve vaše potrebe",
    },
    {
      icon: HiOutlineUserGroup,
      title: "Business Club",
      description: "Pristup zajedničkim prostorima i događanjima",
    },
    {
      icon: AiOutlineCar,
      title: "Parking",
      description: "Privatni parking u sklopu objekta",
    },
  ];

  const included = [
    "Recepcija i usluge concierge servisa",
    "Potpuno opremljen Haworth namještajem",
    "Redovito čišćenje i održavanje",
    "Svi režijski troškovi uključeni",
    "Potpuno opremljena kuhinja",
    "Spremište za bicikle i tuševi",
    "Predivno uređeni Business Club",
    "Prostor za zajedničke ručkove",
  ];

  const plans: Plan[] = [
    {
      size: "1-2 osobe",
      price: "od 560",
      space: "",
      ideal: "Idealno za pojedinca ili manji tim",
    },
    {
      size: "4-7 osoba",
      price: "od 1,080",
      space: "",
      ideal: "Savršeno za rastuće tvrtke",
    },
    {
      size: "7+ osoba",
      price: "Kontakt",
      space: "",
      ideal: "Prilagođene opcije za veće timove",
    },
  ];

  const faqs = [
    {
      q: "Koliko košta najam ureda u Zagrebu?",
      a: "Naši dugoročni najam ureda počinje od 560 € mjesečno za prostor od 2+ radnih mjesta. Cijena uključuje sve režijske troškove, internet, čišćenje i dodatne pogodnosti.",
    },
    {
      q: "Koliko je minimalno trajanje najma?",
      a: "Minimalno trajanje najma je samo 1 mjesec, što vam daje fleksibilnost da prilagodite prostor prema potrebama vašeg poslovanja.",
    },
    {
      q: "Što je sve uključeno u cijenu?",
      a: "Uključeno: potpuno opremljen ured s Haworth namještajem, recepcija, pristup business clubu 0-24, brzi internet (1 Gbps), parking, čišćenje, održavanje i svi režijski troškovi.",
    },
    {
      q: "Gdje se nalazite?",
      a: "Nalazimo se u povijesnoj zgradi Tvornice olovaka Zagreb (TOZ), samo minuta hoda od Autobusne stanice Roginina.",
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
            alt="Dugoročni najam ureda Zagreb"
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
            items={[{ name: "Naslovna", href: "/" }, { name: "Dugoročni najam ureda" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Dugoročni Najam Ureda
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Uredski prostori stvoreni za{" "}
            <span className="font-editorial italic font-medium">
              produktivnost
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl">
            Privatni uredi za pojedince ili timove na lokaciji povijesne zgrade
            TOZ-a
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("bookTour")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 active:scale-[0.98] transition-all flex items-center gap-2">
                Rezerviraj obilazak
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 560€</span>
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
              Sve što vam treba za uspješan rad
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Profesionalan prostor opremljen za maksimalnu produktivnost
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

      {/* Pricing Plans Section */}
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
              Odaberite veličinu koja vam odgovara
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Fleksibilne opcije za timove svake veličine
            </p>
          </div>

          <div className="grid md:grid-cols-3 border-t border-gray-200">
            {plans.map((plan, index) => (
              <div
                key={index}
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
                    {plan.price === "Kontakt" ? plan.price : `${plan.price}€`}
                  </span>
                  {plan.price !== "Kontakt" && (
                    <span className="text-sm text-gray-500">/ mj</span>
                  )}
                </div>
                {plan.space && <p className="text-gray-500 mb-2">{plan.space}</p>}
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
                      : "Rezervirajte"}
                  </Link>
                </div>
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

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sve uključeno u cijenu
              </h2>
              <p className="text-lg text-gray-500 mb-10 max-w-xl">
                Nema skrivenih troškova. Sve što trebate za rad dolazi
                standardno.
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
                    src={officeImage2}
                    alt="Office detail"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Privatni uredi — opremljeni Haworth namještajem
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="col-span-2"
              >
                <div className="relative h-72 rounded-sm overflow-hidden">
                  <Image
                    src={dugorocniImage}
                    alt="Office amenities"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Dugoročni najam — za timove ili pojedince
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed photo moment */}
      <section className="bg-white">
        <div className="relative w-full h-[60vh] overflow-hidden">
          <Image
            src={officeImage1}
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
                  Prostor
                </span>
                <span className="h-px w-16 bg-white/30" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold max-w-2xl">
                Privatni uredi u povijesnoj zgradi TOZ-a
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Lokacija
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Lokacija u srcu Zagreba
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Povijest susreće inovaciju u legendarnoj zgradi TOZ-a na Ilici
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="relative h-96 rounded-sm overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.0576798808734!2d15.914419476765104!3d45.81010321029227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1772107248794!5m2!1sen!2shr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="TOZ Location"
                ></iframe>
              </div>
              <p className="mt-3 text-sm text-gray-500">
                Desk&Co — Poljačka 56, Zagreb
              </p>
            </div>

            <div className="grid sm:grid-cols-2 border-t border-gray-200 pt-10 gap-x-12 gap-y-10">
              <div>
                <div className="text-6xl md:text-7xl font-light tracking-tight text-gray-900 tabular-nums">
                  1
                </div>
                <p className="mt-3 font-semibold text-gray-900">
                  minuta od Autobusne stanice Roginina
                </p>
                <p className="mt-1 text-gray-500">
                  Odlična povezanost javnim prijevozom
                </p>
              </div>
              <div>
                <div className="text-6xl md:text-7xl font-light tracking-tight text-gray-900 tabular-nums">
                  4
                </div>
                <p className="mt-3 font-semibold text-gray-900">
                  minute od stanice za vlak
                </p>
                <p className="mt-1 text-gray-500">
                  Odlična povezanost javnim prijevozom
                </p>
              </div>
            </div>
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
                Spremni za preseliti{" "}
                <span className="font-editorial italic font-medium">ured</span>?
              </h2>

              <p className="mt-6 text-lg text-white/60 max-w-xl">
                Zakažite besplatno razgledavanje i otkrijte savršen prostor za
                vaš tim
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
      <RelatedServices current="longTerm" />
    </>
  );
};

export default LongTermRentalPage;
