"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { motion } from "motion/react";
import receptionImg from "@/assets/images/reception.webp";
import officeImg from "@/assets/images/office.webp";
import clubImg from "@/assets/images/dnc-13.webp";
import meetingImg from "@/assets/images/dnc-05.webp";

type Photo = {
  image: StaticImageData;
  label: string;
  className: string;
  sizes: string;
};

const photos: Photo[] = [
  {
    image: receptionImg,
    label: "Recepcija",
    className: "md:col-span-2 aspect-[4/3] md:aspect-[16/10]",
    sizes: "(min-width: 768px) 61vw, 92vw",
  },
  {
    image: officeImg,
    label: "Privatni uredi",
    className: "aspect-[4/3] md:aspect-auto",
    sizes: "(min-width: 768px) 30vw, 92vw",
  },
  {
    image: clubImg,
    label: "Business club",
    className: "aspect-[4/3]",
    sizes: "(min-width: 768px) 30vw, 92vw",
  },
  {
    image: meetingImg,
    label: "Sobe za sastanke",
    className: "md:col-span-2 aspect-[4/3] md:aspect-[21/9]",
    sizes: "(min-width: 768px) 61vw, 92vw",
  },
];

const GalleryMoment = () => {
  return (
    <section className="bg-linen py-24">
      <div className="shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-espresso max-w-2xl">
            Prostor koji prodaje umjesto nas.
          </h2>
          <p className="text-espresso/70 font-light max-w-md leading-relaxed">
            Industrijski karakter iz 1937., svjetlo i mir današnjeg radnog
            dana. Najbolje se vidi uživo.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.7, delay: (index % 2) * 0.1 }}
              className={`relative overflow-hidden rounded-3xl ${photo.className}`}
            >
              <Image
                src={photo.image}
                alt={photo.label}
                fill
                sizes={photo.sizes}
                className="object-cover"
              />
              <span className="glass-chip absolute bottom-4 left-4 text-cream text-xs px-3.5 py-1.5 rounded-full">
                {photo.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryMoment;
