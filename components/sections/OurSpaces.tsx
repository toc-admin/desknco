"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { route, type PageId } from "@/content/routes";

import receptionImage from "@/assets/images/reception.webp";
import longTermImage from "@/assets/images/longTerm.webp";
import businessClubImage from "@/assets/images/businessClub.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";

type GalleryItem = {
  image: StaticImageData;
  label: string;
  alt: string;
  pageId?: PageId;
  /** Grid pozicija + visina — ide na vanjski element (dijete grida) */
  placement: string;
  sizes: string;
};

const gallery: GalleryItem[] = [
  {
    image: longTermImage,
    label: "Privatni uredi",
    alt: "Potpuno opremljeni privatni uredi za timove ili pojedince",
    pageId: "longTerm",
    placement: "lg:col-span-2 lg:row-span-2 h-72 lg:h-auto",
    sizes: "(max-width: 1024px) 100vw, 50vw",
  },
  {
    image: receptionImage,
    label: "Recepcija",
    alt: "Recepcija Desk&Co prostora",
    placement: "h-64 lg:h-[260px]",
    sizes: "(max-width: 1024px) 100vw, 25vw",
  },
  {
    image: businessClubImage,
    label: "Business club",
    alt: "Business club coworking prostor",
    pageId: "businessClub",
    placement: "h-64 lg:h-[260px]",
    sizes: "(max-width: 1024px) 100vw, 25vw",
  },
  {
    image: meetingRoomImage,
    label: "Sobe za sastanke",
    alt: "Opremljena soba za sastanke za 8 ili manje osoba",
    pageId: "meetingRooms",
    placement: "lg:col-span-2 h-64 lg:h-[260px]",
    sizes: "(max-width: 1024px) 100vw, 50vw",
  },
];

const GalleryCard = ({ item, index }: { item: GalleryItem; index: number }) => {
  const figure = (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative h-full w-full rounded-3xl overflow-hidden shadow-2xl shadow-black/50"
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes={item.sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <figcaption className="absolute bottom-4 left-4 glass-chip rounded-full px-4 py-1.5 text-xs text-cream flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
        {item.label}
      </figcaption>
    </motion.figure>
  );

  if (!item.pageId) {
    return <div className={item.placement}>{figure}</div>;
  }
  return (
    <Link
      href={route(item.pageId)}
      aria-label={item.label}
      className={`block ${item.placement}`}
    >
      {figure}
    </Link>
  );
};

const OurSpaces = () => {
  return (
    <section className="bg-night py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream mb-4">
            Istražite naše prostore
          </h2>
          <p className="text-cream-dim font-light text-lg">
            Svaki prostor dizajniran za maksimalnu produktivnost
          </p>
        </div>

        {/* Asimetrična galerija: jedna velika + tri manje fotografije */}
        <div className="grid gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {gallery.map((item, index) => (
            <GalleryCard key={item.label} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurSpaces;
