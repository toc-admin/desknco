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
            src={buildingImage}
            alt="TOZ Zgrada"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>

        {/* Right — centered text column */}
        <div className="flex items-center px-6 py-16 md:py-20 lg:py-24">
          <div className="max-w-xl mx-auto w-full">
            <div className="mb-6 flex items-center gap-4" aria-hidden="true">
              <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                Od 1937.
              </span>
              <span className="h-px flex-1 bg-gray-200" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Gdje povijest susreće{" "}
              <span className="font-editorial italic font-medium">inovaciju</span>
            </h2>

            <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-10">
              <p>
                <strong>Tvornica Olovaka Zagreb (TOZ)</strong> osnovana je 1937. godine
                i postala ikona zagrebačke industrijske baštine. Zgrada je svjedočila
                razvoju grada i bila dom inovacijama kroz desetljeća.
              </p>
              <p>
                Danas, <strong>Desk&Co</strong> nastavlja tu tradiciju inovacije. U
                povijesnim zidovima TOZ-a stvorili smo moderni prostor za novu generaciju
                poduzetnika - mjesto gdje se spaja duh prošlosti s ritmom modernog poslovanja.
              </p>
              <p>
                Od privatnih ureda do coworking prostora, svaki detalj osmišljen je da
                potakne produktivnost, suradnju i inspiraciju.
              </p>
            </div>

            {/* Small editorial photo card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-10 max-w-xs"
            >
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <Image
                  src={pensImage}
                  alt="TOZ olovke"
                  fill
                  sizes="(max-width: 768px) 80vw, 320px"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="mt-3 text-sm text-gray-500">
                TOZ — Tvornica olovaka Zagreb
              </p>
            </motion.div>

            <Link
              href={route("about")}
              className="group inline-flex items-center gap-2 text-lg font-semibold text-gray-900 underline underline-offset-8 decoration-gray-300 hover:decoration-gray-900 transition-colors"
            >
              Naša priča
              <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TOZStory;
