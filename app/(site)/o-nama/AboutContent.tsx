"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { BsArrowRight, BsBuilding, BsPeople, BsAward } from "react-icons/bs";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { RiCommunityLine } from "react-icons/ri";
import { route } from "@/content/routes";
import aboutImage from "@/assets/images/heroImage.webp"; // Use your TOZ building image
import tozHistoryImage from "@/assets/images/businessClub.webp"; // Add appropriate image
import fullBleedImage from "@/assets/images/dnc-14.webp";
import Breadcrumbs from "@/components/Breadcrumbs";

type ValueItem = {
  icon: IconType;
  title: string;
  description: string;
};

const AboutContent = () => {
  const values: ValueItem[] = [
    {
      icon: HiOutlineLightningBolt,
      title: "Inovacija",
      description: "Spojimo povijest TOZ-a s modernim pristupom radu",
    },
    {
      icon: RiCommunityLine,
      title: "Zajednica",
      description: "Gradimo mrežu poduzetnika koji se međusobno podržavaju",
    },
    {
      icon: BsAward,
      title: "Kvaliteta",
      description: "Premium prostori i usluge za zahtjevne profesionalce",
    },
    {
      icon: BsPeople,
      title: "Fleksibilnost",
      description: "Prilagođavamo se potrebama modernog načina rada",
    },
  ];

  const stats = [
    {
      number: "2300+",
      label: "m² prostora",
    },
    {
      number: "55",
      label: "Privatnih ureda",
    },
    {
      number: "50+",
      label: "Zadovoljnih klijenata",
    },
    {
      number: "24/7",
      label: "Pristup prostorima",
    },
  ];

  const timeline = [
    {
      year: "1937",
      title: "TOZ - Tvornica olovaka Zagreb",
      description: "Zgrada TOZ-a postaje ikona zagrebačke industrijske baštine",
    },
    {
      year: "2024",
      title: "Obnova zgrade",
      description:
        "Povijesna zgrada dobiva novi život kao moderni poslovni prostor",
    },
    {
      year: "2025",
      title: "Desk&Co osnivanje",
      description:
        "Otvaramo vrata i kreiramo prostor za novu generaciju poduzetnika",
    },
    {
      year: "2025",
      title: "Rast zajednice",
      description: "Postajemo dom za 50+ tvrtki i stotine profesionalaca",
    },
  ];

  const team = [
    {
      name: "Recepcija",
      role: "Tu smo za vas",
      description: "Naš tim na recepciji dostupan je za sva pitanja i potrebe.",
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
            src={aboutImage}
            alt="O nama Desk&Co"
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
            items={[{ name: "Naslovna", href: "/" }, { name: "O nama" }]}
          />
          <div>
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              O Nama
            </span>
          </div>

          <h1 className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Gdje povijest susreće{" "}
            <span className="font-editorial italic font-medium">
              budućnost
            </span>
          </h1>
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

      {/* Stats — huge thin numbers band */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-10 md:mb-12 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Brojke
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-6 py-6 lg:py-2 border-gray-200 ${
                  index % 2 === 1 ? "border-l" : ""
                } ${index > 1 ? "lg:border-l" : ""} ${
                  index === 0 ? "pl-0" : ""
                }`}
              >
                <div className="text-6xl md:text-7xl font-light tracking-tight text-gray-900 tabular-nums">
                  {stat.number}
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story — editorial two-col */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <div className="mb-6 flex items-center gap-4" aria-hidden="true">
                <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
                  Od 1937.
                </span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                Naša{" "}
                <span className="font-editorial italic font-medium">priča</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed max-w-xl">
                <p>
                  <strong>
                    Zapadni dio Zagreba konačno je dobio moderni uredski prostor
                    koji zaslužuje.
                  </strong>{" "}
                  Desk&Co je nastao iz vizije spajanja bogate povijesti
                  zagrebačke industrije s potrebama modernog načina rada.
                  Smješteni u kultnoj zgradi <strong>TOZ-a</strong> (Tvornica
                  olovaka Zagreb), osnovanoj 1937. godine, nudimo više od
                  uredskog prostora.
                </p>
                <p>
                  Vjerujemo da radni prostor ne bi trebao biti samo mjesto gdje
                  provodite 8 sati dnevno. To je mjesto gdje se rađaju ideje,
                  gdje se gradi zajednica i gdje svaki dan dolazite s
                  entuzijazmom.
                </p>
                <p>
                  U povijesnim zidovima TOZ-a stvorili smo fleksibilni prostor
                  koji odgovara potrebama startupa, freelancera, malih i
                  srednjih tvrtki. Od privatnih ureda do coworking prostora,
                  svaki detalj osmišljen je s jednim ciljem -
                  <strong> vaš uspjeh</strong>.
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
                  src={tozHistoryImage}
                  alt="TOZ zgrada"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                <BsBuilding
                  className="w-4 h-4 text-gray-500 shrink-0"
                  aria-hidden="true"
                />
                Povijesna zgrada TOZ-a danas je dom modernih poduzetnika
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full-bleed image moment */}
      <section className="bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-[55vh] overflow-hidden"
        >
          <Image
            src={fullBleedImage}
            alt="Desk&Co prostori u zgradi TOZ-a"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="w-[min(92%,1800px)] mx-auto">
          <p className="py-4 text-sm text-gray-500">
            Desk&Co — TOZ zgrada, Poljačka 56, Zagreb
          </p>
        </div>
      </section>

      {/* Values — typographic grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Vrijednosti
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Naše{" "}
              <span className="font-editorial italic font-medium">
                vrijednosti
              </span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Principi koji nas vode u svemu što radimo
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10">
            {values.map((value) => (
              <div key={value.title}>
                <div className="flex items-center gap-3 mb-1.5">
                  <value.icon
                    className="w-5 h-5 text-gray-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold text-gray-900">{value.title}</h3>
                </div>
                <p className="text-gray-500 pl-8">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline — hairline-left rows */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Povijest
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Naša{" "}
              <span className="font-editorial italic font-medium">
                povijest
              </span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Od industrijske ikone do modernog coworking prostora
            </p>
          </div>

          <div>
            {timeline.map((item) => (
              <div
                key={`${item.year}-${item.title}`}
                className="border-l border-gray-200 pl-8 md:pl-12 pb-12 last:pb-0 md:grid md:grid-cols-[10rem_1fr] md:gap-12"
              >
                <div className="text-4xl md:text-5xl font-bold text-gray-900 tabular-nums">
                  {item.year}
                </div>
                <div className="mt-3 md:mt-1">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-gray-500 max-w-xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team — typographic block */}
      <section className="py-24 md:py-32 bg-white">
        <div className="w-[min(92%,1800px)] mx-auto">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Tim
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Naš <span className="font-editorial italic font-medium">tim</span>
            </h2>
            <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
              Posvećeni smo vašem uspjehu i tu smo za sve što trebate
            </p>
          </div>

          <div className="border-t border-gray-200 pt-12 md:pt-16">
            {team.map((member) => (
              <div key={member.name} className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <BsPeople
                    className="w-6 h-6 text-gray-500"
                    aria-hidden="true"
                  />
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {member.name}
                  </h3>
                </div>
                <p className="mt-2 pl-9 text-[11px] uppercase tracking-[0.18em] text-gray-500">
                  {member.role}
                </p>
                <p className="mt-3 pl-9 text-lg text-gray-500">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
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
            Postanite dio naše{" "}
            <span className="font-editorial italic font-medium">priče</span>
          </h2>

          <p className="mt-6 text-lg text-white/60 max-w-xl">
            Zakažite razgledavanje i otkrijte kako Desk&Co može biti savršeno
            mjesto za vaš rast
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
            <Link
              href={route("contact")}
              className="inline-flex items-center justify-center border border-white/40 text-white rounded-full px-6 py-3 font-semibold text-sm hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300"
            >
              Kontaktirajte nas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutContent;
