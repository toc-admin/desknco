"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight, BsTelephone } from "react-icons/bs";
import { FaCheck } from "react-icons/fa";
import FaqComponent, { type FaqItem } from "@/components/FaqComponent";
import { faqPageJsonLd, JsonLd } from "@/lib/jsonld";
import heroImage from "@/assets/images/businessClub.webp";
import clubImage from "@/assets/images/dnc-13.webp";
import communityImage from "@/assets/images/dnc-14.webp";
import deskImage from "@/assets/images/dnc-05.webp";
import RelatedServices from "@/components/sections/RelatedServices";
import Breadcrumbs from "@/components/Breadcrumbs";

type Audience = {
  title: string;
  description: string;
};

const CoworkingPage = () => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: "coworking_cta",
    });
  };

  const clubPerks = [
    "Pristup radnim danom od 8:30 do 16:30",
    "Internet brzine 1 Gbps u cijelom prostoru",
    "Kava i čaj uključeni, bez ograničenja",
    "Printer i skener na raspolaganju",
    "Networking večeri 2x mjesečno",
    "Radionice i edukacije za članove",
    "Pitch eventi i susreti sa zajednicom",
  ];

  const audiences: Audience[] = [
    {
      title: "Freelanceri",
      description:
        "Profesionalno radno okruženje umjesto kuhinjskog stola — i zajednica koja razumije kako radite",
    },
    {
      title: "Remote radnici",
      description:
        "Radite za stranog poslodavca iz Zagreba? Stabilan internet, miran stol i ljudi oko vas",
    },
    {
      title: "Konzultanti",
      description:
        "Reprezentativna baza između sastanaka s klijentima, u zgradi s recepcijom i sobama za sastanke",
    },
    {
      title: "Startupi",
      description:
        "Niska fiksna režija u fazi kad svaki euro ide u proizvod — a networking dolazi besplatno",
    },
    {
      title: "Digitalni nomadi",
      description:
        "Fleksibilno članstvo bez dugoročne obveze, u gradu koji je sve popularnija nomadska baza",
    },
    {
      title: "Mali timovi",
      description:
        "Dva-tri stola u dijeljenom uredu dok ne dođe vrijeme za vlastiti privatni prostor",
    },
  ];

  const faqs: FaqItem[] = [
    {
      id: 1,
      question: "Koje je radno vrijeme coworking prostora?",
      answer:
        "Business Club članovima je dostupan radnim danom od 8:30 do 16:30. Ako vam treba pristup 0-24, to nude naši privatni uredi — rado ćemo vam pokazati obje opcije na obilasku.",
    },
    {
      id: 2,
      question: "Što je uključeno u Business Club članstvo?",
      answer:
        "Članstvo od 110 € mjesečno uključuje radno mjesto u Business Clubu, internet 1 Gbps, kavu i čaj bez ograničenja, korištenje printera te sve networking večeri, radionice i pitch evente. Nema skrivenih doplata.",
    },
    {
      id: 3,
      question: "Mogu li u coworkingu primati klijente?",
      answer:
        "Da. Kraći sastanci mogu se održati u loungeu Business Cluba, a za formalnije sastanke članovi po povlaštenim cijenama rezerviraju opremljene sobe za sastanke s ekranom i video konferencijskom opremom.",
    },
    {
      id: 4,
      question: "Ima li fiksnih stolova ili su samo flex mjesta?",
      answer:
        "Nudimo oboje. Flex stol birate svaki dan iznova, a fiksni (dedicated) stol rezerviran je samo za vas — s mogućnošću da ostavite monitor i stvari. Fiksnih stolova je ograničen broj pa preporučamo raniji upit.",
    },
    {
      id: 5,
      question: "Kako se mogu učlaniti?",
      answer:
        "Najjednostavnije je rezervirati besplatan obilazak — pokažemo vam prostor, upoznate zajednicu, odgovorimo na sva pitanja i ako vam odgovara, članstvo aktiviramo isti dan. Možete nas i nazvati ili poslati upit putem kontakt forme; odgovaramo isti radni dan.",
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
            alt="Coworking Zagreb - Business Club u zgradi TOZ-a"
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
            items={[{ name: "Naslovna", href: "/" }, { name: "Coworking Zagreb" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Business Club · Zgrada TOZ-a
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.05]">
            Coworking u srcu{" "}
            <span className="font-editorial italic font-medium">Zagreba</span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-9 max-w-xl">
            Business Club u povijesnoj zgradi TOZ-a: fiksni i flex stolovi,
            brzi internet, kava uključena i zajednica koja se stvarno
            povezuje.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link href={route("bookTour")}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 active:scale-[0.98] transition-all duration-300 flex items-center gap-2">
                Rezerviraj obilazak
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 110 €</span>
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

      {/* More than a desk */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Business Club
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                Više od{" "}
                <span className="font-editorial italic font-medium">stola</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed mb-10 max-w-2xl">
                <p>
                  Coworking prostor u Desk&Co nije samo stol i Wi-Fi. Business
                  Club zamišljen je kao dijeljeni ured u kojem se stvarno
                  radi — i zajednica u kojoj se stvarno upoznaje. Smješten je u
                  povijesnoj zgradi Tvornice olovaka Zagreb (TOZ), minutu hoda
                  od stanice Roginina, u prostoru koji spaja industrijsku
                  povijest i moderan dizajn.
                </p>
                <p>
                  Radnim danom od 8:30 do 16:30 na raspolaganju su vam radna
                  mjesta, internet brzine 1 Gbps, kava i čaj bez ograničenja te
                  printer. No prava vrijednost članstva je ono što se događa
                  između radnih sati: networking večeri dva puta mjesečno,
                  praktične radionice i pitch eventi na kojima članovi
                  predstavljaju projekte i pronalaze suradnike, klijente i
                  investitore.
                </p>
                <p>
                  Birate između flex stola, koji svaki dan zauzmete gdje vam
                  odgovara, i fiksnog stola koji je rezerviran samo za vas — s
                  monitorom i stvarima koje slobodno ostavljate preko noći. U
                  oba slučaja radite u mirnom, svijetlom prostoru s visokim
                  industrijskim stropovima, okruženi ljudima koji rade na
                  vlastitim projektima, a ne u prolaznoj kafićkoj gužvi.
                </p>
              </div>
              <ul>
                {clubPerks.map((perk, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-4 border-t border-gray-200 last:border-b py-4"
                  >
                    <FaCheck
                      className="w-3.5 h-3.5 text-gray-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-gray-700">{perk}</span>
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
                    src={clubImage}
                    alt="Business Club coworking prostor u Zagrebu"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Business Club — dijeljeni ured u zgradi TOZ-a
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
                    src={communityImage}
                    alt="Zajednica Desk&Co coworkinga"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Zajednica Desk&Co coworkinga
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                  <Image
                    src={deskImage}
                    alt="Radna mjesta u dijeljenom uredu"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Radna mjesta u dijeljenom uredu
                </p>
              </motion.div>
            </div>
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
            src={communityImage}
            alt="Zajednica Desk&Co coworkinga"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
            <div className="w-[min(92%,1800px)] mx-auto">
              <div className="mb-4 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                  Zajednica
                </span>
                <span className="h-px w-16 bg-white/30" />
              </div>
              <p className="text-white text-2xl md:text-3xl font-bold max-w-2xl">
                Zajednica koja se stvarno povezuje
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Who is it for */}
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
              Za koga je coworking?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-md md:text-right">
              Dijeljeni ured najbolje funkcionira kad fleksibilnost vrijedi
              više od vlastita četiri zida. Naši članovi dolaze iz vrlo
              različitih svjetova, ali dijele isti razlog: žele profesionalan
              prostor bez troška i obveze vlastitog ureda.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {audiences.map((item) => (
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

      {/* Coworking or private office */}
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
              Coworking ili privatni ured?
            </h2>
            <p className="text-lg text-gray-500 md:max-w-md md:text-right">
              Iskreno — coworking nije za svakoga. Evo kako mi savjetujemo
              klijente kad nas pitaju što odabrati, bez prodajne priče i bez
              guranja skuplje opcije.
            </p>
          </div>

          <div className="grid md:grid-cols-2 border-t border-gray-200 pt-12 md:pt-16">
            <div className="md:pr-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Coworking je bolji izbor kad…
              </h3>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  radite sami ili ste tim od 1–3 osobe
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  želite minimalan fiksni trošak i nula obveza oko prostora
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  networking i zajednica su vam dio motivacije za dolazak
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  radno vrijeme 8:30–16:30 pokriva vaš ritam rada
                </li>
              </ul>
            </div>

            <div className="mt-12 md:mt-0 md:border-l border-gray-200 md:pl-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Privatni ured je bolji izbor kad…
              </h3>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  tim ima 2+ osoba i puno telefonskih ili video poziva
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  radite s povjerljivim podacima ili trebate mir iza vrata
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  trebate pristup 0-24 i prostor koji možete brendirati
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck
                    className="w-3.5 h-3.5 text-gray-500 flex-shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  primate klijente i važan vam je vlastiti adresirani prostor
                </li>
              </ul>
            </div>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mt-12 md:mt-16">
            Dobra vijest: u istoj zgradi nudimo oboje, pa prijelaz iz
            coworkinga u vlastiti prostor znači samo selidbu na drugi kat —
            zadržavate adresu, recepciju, zajednicu i sve navike koje ste već
            stekli.
            Pogledajte naše{" "}
            <Link
              href={route("servicedOffices")}
              className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              servisirane urede
            </Link>{" "}
            sa svime uključenim u cijenu ili{" "}
            <Link
              href={route("longTerm")}
              className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              dugoročni najam ureda
            </Link>{" "}
            za timove koji žele stabilnu bazu na više godina.
          </p>
        </div>
      </section>

      {/* Membership */}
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
              Business Club članstvo
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Jedno članstvo, sve uključeno — bez ugovora na godine i bez
              doplata za kavu
            </p>
          </div>

          <div className="grid md:grid-cols-[1fr_1fr] gap-10 md:gap-16 border-t border-gray-200 bg-gray-50 px-6 md:px-12 py-10 md:py-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-4">
                Business Club
              </p>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl md:text-5xl font-bold text-gray-900">
                  110 €
                </span>
                <span className="text-sm text-gray-500">/ mj</span>
              </div>
              <Link
                href={route("bookTour")}
                className="group inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:bg-gray-800 active:scale-[0.98] transition-all"
              >
                Rezervirajte obilazak
                <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <BsArrowRight aria-hidden="true" />
                </span>
              </Link>
            </div>
            <ul className="md:border-l border-gray-200 md:pl-16 self-center">
              {[
                "Radno mjesto radnim danom 8–17 h",
                "Internet 1 Gbps i printer",
                "Kava i čaj bez ograničenja",
                "Networking večeri 2x mjesečno",
                "Radionice i pitch eventi",
                "Povlaštene cijene soba za sastanke",
              ].map((feature, idx) => (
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

          <p className="text-lg text-gray-600 max-w-3xl mt-12">
            Članstvo se plaća mjesec za mjesec, bez ugovorne obveze na godinu
            dana — ostajete dok vam prostor i zajednica donose vrijednost.
            Trebate radni stol samo povremeno? Za jedan dan ili nekoliko dana
            mjesečno pogledajte{" "}
            <Link
              href={route("dailyRent")}
              className="font-semibold text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              dnevni najam ureda
            </Link>{" "}
            — bez članstva i bez obveza.
          </p>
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
            title="Često postavljana pitanja o coworkingu"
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
                Dođite raditi jedan dan — na nama je{" "}
                <span className="font-editorial italic font-medium">kava</span>
              </h2>

              <p className="mt-6 text-lg text-white/60 max-w-xl">
                Rezervirajte obilazak Business Cluba i upoznajte prostor i
                zajednicu prije nego što se odlučite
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
      <RelatedServices current="coworking" />
    </>
  );
};

export default CoworkingPage;
