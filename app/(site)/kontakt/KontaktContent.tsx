"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import {
  BsArrowRight,
  BsEnvelope,
  BsTelephone,
  BsGeoAlt,
} from "react-icons/bs";
import { route } from "@/content/routes";
import ContactForm from "@/components/ContactForm";
import FaqComponent, { type FaqItem } from "@/components/FaqComponent";
import heroImg from "@/assets/images/heroImage.webp";
import Breadcrumbs from "@/components/Breadcrumbs";

type ContactInfoItem = {
  icon: IconType;
  title: string;
  content: string;
  link: string;
};

const KontaktContent = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "kontakt",
    });
  };

  const trackEmailClick = () => {
    window.dataLayer?.push({
      event: "email_click",
      location: "kontakt",
    });
  };

  const contactInfo: ContactInfoItem[] = [
    {
      icon: BsEnvelope,
      title: "Email",
      content: "recepcija@desknco.com",
      link: "mailto:recepcija@desknco.com",
    },
    {
      icon: BsTelephone,
      title: "Telefon",
      content: "+385 1 7730 093",
      link: "tel:+38517730093",
    },
    {
      icon: BsGeoAlt,
      title: "Adresa",
      content: "Poljačka 56, 10000 Zagreb",
      link: "https://www.google.com/maps/place/Desk%26Co/@45.8100994,15.9121235,17z/data=!3m1!4b1!4m6!3m5!1s0x4765d120c219c8b9:0xc66cfb2dca595e0b!8m2!3d45.8100995!4d15.9169944!16s%2Fg%2F11mk9gp1xh?entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",
    },
  ];

  const steps = [
    {
      step: "1",
      title: "Pošaljite upit",
      description: "Ispunite kontakt formu s vašim podacima",
    },
    {
      step: "2",
      title: "Odgovorimo brzo",
      description: "Javit ćemo vam se u roku od nekoliko sati",
    },
    {
      step: "3",
      title: "Zakažite razgledavanje",
      description: "Dođite i pogledajte prostor uživo",
    },
  ];

  const visitInfo = [
    { title: "Javni prijevoz", description: "Stanica za vlak udaljena 300 m" },
    { title: "Parking", description: "Privatni + javna parkirališta" },
    { title: "Pješice", description: "5 min od Ilice" },
  ];

  const faqs: FaqItem[] = [
    {
      id: 1,
      question: "Koje vrste ureda nudite?",
      answer:
        "Nudimo privatne urede za timove od 2+ osoba s dugoročnim najmom, dnevni najam privatnih ureda, profesionalne sobe za sastanke do 8 osoba, virtualni ured i Business Club membership.",
    },
    {
      id: 2,
      question: "Što je uključeno u cijenu najma?",
      answer:
        "Cijena uključuje potpuno opremljene urede, recepciju, pristup business clubu, brzu internet vezu (1 Gbps), redovito čišćenje i održavanje te sve režijske troškove.",
    },
    {
      id: 4,
      question: "Postoji li mogućnost parkinga?",
      answer:
        "Da, dostupan je privatni parking u sklopu objekta uz prethodnu najavu, te javna parkirališta u neposrednoj blizini (zona 1).",
    },
    {
      id: 5,
      question: "Kakvi su uvjeti najma?",
      answer:
        "Za dugoročni najam minimalno trajanje je 1 mjesec. Za dnevni najam i sobe za sastanke možete rezervirati po potrebi bez dugoročne obveze. Business Club membership nema obveze.",
    },
    {
      id: 6,
      question: "Mogu li razgledati prostor prije rezervacije?",
      answer:
        "Naravno! Pozivamo vas da zakažete razgledavanje prostora kako biste vidjeli naše urede uživo i osjetili atmosferu. Rezervirajte online ili nas kontaktirajte.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroImg}
            alt="Kontakt Desk&Co"
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <Breadcrumbs
            variant="dark"
            centered
            className="mb-6"
            items={[{ name: "Naslovna", href: "/" }, { name: "Kontakt" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Kontaktirajte nas
            </span>
          </div>

          <h1 className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Pronađimo zajedno savršen{" "}
            <span className="font-editorial italic font-medium">prostor</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            Imate pitanja? Želite razgledati prostore? Tu smo da vam pomognemo
          </p>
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

      {/* Contact info — typographic 3-col row with hairlines */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-10 md:mb-12 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Kontakt
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid md:grid-cols-3">
            {contactInfo.map((info, index) => (
              <a
                key={info.title}
                href={info.link}
                target={info.title === "Adresa" ? "_blank" : "_self"}
                rel={info.title === "Adresa" ? "noopener noreferrer" : ""}
                onClick={() => {
                  if (info.link.startsWith("tel:")) {
                    trackPhoneClick();
                  } else if (info.link.startsWith("mailto:")) {
                    trackEmailClick();
                  }
                }}
                className={`group py-6 md:py-2 border-gray-200 border-t md:border-t-0 first:border-t-0 ${
                  index > 0 ? "md:border-l md:pl-10" : ""
                } ${index < contactInfo.length - 1 ? "md:pr-10" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <info.icon
                    className="w-5 h-5 text-gray-500"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                    {info.title}
                  </span>
                </div>
                <p className="mt-3 text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 break-words underline-offset-4 decoration-gray-300 group-hover:underline transition-colors">
                  {info.content}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form — two-col editorial */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left — kicker + h2 + reassurance */}
            <div>
              <div className="mb-6 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                  Pišite nam
                </span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Pošaljite nam{" "}
                <span className="font-editorial italic font-medium">upit</span>
              </h2>
              <p className="text-lg text-gray-500 mb-10 max-w-xl">
                Popunite formu i javit ćemo vam se u najkraćem mogućem roku.
                Obično odgovaramo u roku od nekoliko sati.
              </p>

              {/* Steps — typographic rows */}
              <div className="mb-10">
                {steps.map((item) => (
                  <div
                    key={item.step}
                    className="border-t border-gray-200 last:border-b py-5 grid grid-cols-[2.5rem_1fr] gap-4 items-baseline"
                  >
                    <span className="text-2xl font-light text-gray-300 tabular-nums">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-gray-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-500 mb-3">
                Preferirate direktan razgovor?
              </p>
              <a
                href="tel:+38517730093"
                onClick={trackPhoneClick}
                className="group inline-flex items-center gap-2 font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
              >
                Nazovite nas odmah
                <BsArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Right — form, hairline frame */}
            <div className="border border-gray-200 rounded-sm p-6 md:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map — editorial block */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Lokacija
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Posjetite{" "}
              <span className="font-editorial italic font-medium">nas</span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              TOZ - Tvornica olovaka Zagreb, samo 5 minuta od Trga
            </p>
          </div>

          <div className="border border-gray-200 rounded-sm overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.057870306277!2d15.91212349221859!3d45.81009939651833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1761210443947!5m2!1sen!2shr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Desk&Co Location"
            ></iframe>
          </div>

          <div className="mt-10 md:mt-12 border-t border-gray-200 pt-8 grid sm:grid-cols-3 gap-x-12 gap-y-6">
            {visitInfo.map((item) => (
              <div key={item.title}>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Česta pitanja
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>
        </div>
        <FaqComponent title="Često postavljana pitanja" faqs={faqs} />
      </section>

      {/* Final CTA — dark editorial close */}
      <section className="bg-[#0F1216]">
        <div className="w-[min(92%,1800px)] mx-auto py-28 md:py-36">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">
              Kontakt
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Još imate{" "}
            <span className="font-editorial italic font-medium">pitanja</span>?
          </h2>

          <p className="mt-6 text-lg text-white/60 max-w-xl">
            Kontaktirajte nas direktno ili zakažite razgledavanje
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href={route("bookTour")}
              className="group inline-flex items-center gap-3 bg-white text-black rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] transition-all"
            >
              Zakažite razgledavanje
              <span className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <BsArrowRight aria-hidden="true" />
              </span>
            </Link>
            <a
              href="tel:+38517730093"
              onClick={trackPhoneClick}
              className="inline-flex items-center justify-center border border-white/40 text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300"
            >
              Nazovi nas
            </a>
          </div>

          <p className="mt-8 text-sm text-white/60">
            Ili nam pišite na{" "}
            <a
              href="mailto:recepcija@desknco.com"
              onClick={trackEmailClick}
              className="text-white/80 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors"
            >
              recepcija@desknco.com
            </a>
          </p>
        </div>
      </section>
    </>
  );
};

export default KontaktContent;
