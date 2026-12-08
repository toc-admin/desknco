"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight } from "react-icons/bs";
import buildingImage from "@/assets/images/building.webp";
import pensImage from "@/assets/images/pens.webp";

const TOZStory = () => {
  return (
    <section className="bg-night py-20 md:py-28">
      <div className="shell">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Lijevo — fotografska kompozicija: zgrada + manja kartica s olovkama */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative h-[420px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl shadow-black/50"
            >
              <Image
                src={buildingImage}
                alt="Zgrada Tvornice olovaka Zagreb (TOZ)"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 glass-chip rounded-full px-4 py-1.5 text-xs text-cream flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Zgrada TOZ-a
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group absolute -bottom-8 -right-4 md:-right-8 w-44 md:w-56 h-32 md:h-40 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 hidden sm:block"
            >
              <Image
                src={pensImage}
                alt="TOZ olovke — industrijska baština Zagreba"
                fill
                sizes="224px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Desno — priča */}
          <div>
            <span className="inline-flex items-center gap-2 glass-chip rounded-full px-4 py-1.5 text-xs text-cream-dim mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
              Od 1937.
            </span>

            <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream mb-6">
              Gdje povijest susreće inovaciju
            </h2>

            <div className="space-y-4 text-cream-dim font-light leading-relaxed mb-9 [&_strong]:text-cream [&_strong]:font-normal">
              <p>
                <strong>Tvornica Olovaka Zagreb (TOZ)</strong> osnovana je 1937.
                godine i postala ikona zagrebačke industrijske baštine. Zgrada
                je svjedočila razvoju grada i bila dom inovacijama kroz
                desetljeća.
              </p>
              <p>
                Danas, <strong>Desk&Co</strong> nastavlja tu tradiciju
                inovacije. U povijesnim zidovima TOZ-a stvorili smo moderni
                prostor za novu generaciju poduzetnika - mjesto gdje se spaja
                duh prošlosti s ritmom modernog poslovanja.
              </p>
              <p>
                Od privatnih ureda do coworking prostora, svaki detalj osmišljen
                je da potakne produktivnost, suradnju i inspiraciju.
              </p>
            </div>

            <Link
              href={route("about")}
              className="group inline-flex items-center gap-2 glass-panel text-cream font-light px-7 py-3.5 rounded-full hover:bg-white/10 active:scale-[0.98]"
            >
              Naša priča
              <BsArrowRight
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TOZStory;
