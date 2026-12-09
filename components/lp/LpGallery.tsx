"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "motion/react";

export type GalleryPhoto = {
  src: StaticImageData;
  alt: string;
  caption: string;
};

type LpGalleryProps = {
  photos: GalleryPhoto[];
};

/**
 * Red od 3 fotografije s potpisima. Animira se samo fotografija
 * (whileInView); potpisi su izvan motion elementa i SSR-vidljivi.
 */
const LpGallery = ({ photos }: LpGalleryProps) => {
  return (
    <section className="bg-white pb-16 md:pb-20">
      <div className="w-[min(92%,1800px)] mx-auto grid sm:grid-cols-3 gap-5">
        {photos.map((photo, index) => (
          <figure key={photo.caption}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative aspect-[4/3] overflow-hidden rounded-sm"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 92vw, 30vw"
                className="object-cover"
              />
            </motion.div>
            <figcaption className="mt-2 text-sm text-gray-500">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default LpGallery;
