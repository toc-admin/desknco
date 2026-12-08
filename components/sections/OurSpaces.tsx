"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight, BsWifi } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";

import longTermImage from "@/assets/images/longTerm.webp";
import dayRentImage from "@/assets/images/dayRent.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";

type Space = {
  image: StaticImageData;
  title: string;
  description: string;
  price: string;
  period: string;
  capacity: string;
  features: string[];
  link: string;
};

const OurSpaces = () => {
  const spaces: Space[] = [
    {
      image: longTermImage,
      title: "Dugoročni najam ureda",
      description: "Potpuno opremljeni privatni uredi za timove ili pojedince",
      price: "od 560€",
      period: "/ mjesečno",
      capacity: "1+",
      features: ["Pristup 24/7", "Recepcija", "Business Club"],
      link: route("longTerm"),
    },
    {
      image: dayRentImage,
      title: "Dnevni najam ureda",
      description: "Fleksibilni uredski prostor bez dugoročne obveze",
      price: "od 60€",
      period: "/ dan",
      capacity: "1-7",
      features: ["8:00-17:00h", "Wi-Fi", "Business Club"],
      link: route("dailyRent"),
    },
    {
      image: meetingRoomImage,
      title: "Sobe za sastanke",
      description: "Opremljena soba za sastanke za 8 ili manje osoba",
      price: "od 40€",
      period: "/ sat",
      capacity: "8",
      features: ["Full HD ekran", "Bijela ploča", "Catering opcija"],
      link: route("meetingRooms"),
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-ink mb-4 leading-[1.1]"
          >
            Istražite naše prostore
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Svaki prostor dizajniran za maksimalnu produktivnost
          </motion.p>
        </div>

        {/* Spaces Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {spaces.map((space, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={space.image}
                  alt={space.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {space.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {space.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold text-gray-900">
                    {space.price}
                  </span>
                  <span className="text-gray-500">{space.period}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                    <HiOutlineUserGroup className="w-5 h-5 text-gray-700" />
                    <span className="text-sm font-medium">{space.capacity}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                    <BsWifi className="w-5 h-5 text-gray-700" />
                    <span className="text-sm font-medium">1 Gbps</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {space.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href={space.link}>
                  <button className="group w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
                    Saznaj više
                    <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurSpaces;
