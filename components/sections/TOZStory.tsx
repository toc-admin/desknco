"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight } from "react-icons/bs";
import buildingImage from "@/assets/images/building.webp";
import workspaceImage from "@/assets/images/businessClub.webp";
import pensImage from "@/assets/images/pens.webp";

const TOZStory = () => {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              Naša priča
            </span>

            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-ink mb-6 leading-[1.1]">
              Gdje povijest susreće inovaciju
            </h2>

            <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-8">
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

            <Link href={route("about")}>
              <button className="group bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all flex items-center gap-2">
                Naša priča
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>

          {/* Right - Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {/* Large image - top left spanning 2 rows */}
            <div className="relative col-span-2 rounded-2xl overflow-hidden h-96 shadow-xl">
              <Image
                src={buildingImage}
                alt="TOZ Zgrada"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Bottom left */}
            <div className="relative rounded-2xl overflow-hidden h-56 shadow-xl">
              <Image
                src={pensImage}
                alt="TOZ Povijest"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Bottom right */}
            <div className="relative rounded-2xl overflow-hidden h-56 shadow-xl">
              <Image
                src={workspaceImage}
                alt="Moderni Prostor"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TOZStory;
