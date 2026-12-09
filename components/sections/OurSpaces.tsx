"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { route } from "@/content/routes";

import businessClubImage from "@/assets/images/businessClub.webp";
import longTermImage from "@/assets/images/longTerm.webp";
import dayRentImage from "@/assets/images/dayRent.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";
import receptionImage from "@/assets/images/reception.webp";

type Space = {
  image: StaticImageData;
  alt: string;
  caption: string;
  link: string;
};

const OurSpaces = () => {
  const spaces: Space[] = [
    {
      image: longTermImage,
      alt: "Dugoročni najam ureda",
      caption: "Privatni uredi — za timove ili pojedince",
      link: route("longTerm"),
    },
    {
      image: dayRentImage,
      alt: "Dnevni najam ureda",
      caption: "Dnevni najam — bez dugoročne obveze",
      link: route("dailyRent"),
    },
    {
      image: meetingRoomImage,
      alt: "Sobe za sastanke",
      caption: "Sobe za sastanke — do 8 osoba",
      link: route("meetingRooms"),
    },
    {
      image: receptionImage,
      alt: "Recepcija Desk&Co",
      caption: "Virtualni ured — poslovna adresa u Desk&Co",
      link: route("virtualOffice"),
    },
  ];

  return (
    <section className="bg-white pb-24 md:pb-32">
      {/* Full-bleed photo moment */}
      <div className="relative w-full h-[75vh] overflow-hidden">
        <Image
          src={businessClubImage}
          alt="Desk&Co Business Club"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Bottom-left caption block */}
        <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-14">
          <div className="w-[min(92%,1800px)] mx-auto">
            <div className="mb-4 flex items-center gap-4" aria-hidden="true">
              <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                Galerija
              </span>
              <span className="h-px w-16 bg-white/30" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white max-w-3xl">
              Istražite naše{" "}
              <span className="font-editorial italic font-medium">prostore</span>
            </h2>
            <p className="mt-3 text-white/80 text-lg max-w-xl">
              Svaki prostor dizajniran za maksimalnu produktivnost.
            </p>
          </div>
        </div>
      </div>

      {/* Editorial photo strip */}
      <div className="w-[min(92%,1800px)] mx-auto mt-14 md:mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {spaces.map((space, index) => (
            <Link key={space.caption} href={space.link} className="group block">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative aspect-[4/5] rounded-sm overflow-hidden"
              >
                <Image
                  src={space.image}
                  alt={space.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
              <p className="mt-3 text-sm text-gray-500">{space.caption}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurSpaces;
