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
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <div>
            <div className="mb-6 flex items-center gap-4" aria-hidden="true"><span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">Od 1937.</span><span className="h-px flex-1 bg-gray-200" /></div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Gdje povijest susreće <span className="font-editorial italic font-medium">inovaciju</span>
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
              <button className="group bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 active:scale-[0.98] transition-all duration-300 flex items-center gap-2">
                Naša priča
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Right - Image Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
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
