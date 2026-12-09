"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight } from "react-icons/bs";

// Import images
import longTermImage from "@/assets/images/longTerm.webp";
import dayRentImage from "@/assets/images/dayRent.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";
import virtualOfficeImage from "@/assets/images/reception.webp";
import businessClubImage from "@/assets/images/businessClub.webp";

type Service = {
  title: string;
  subtitle: string;
  price: string;
  image: StaticImageData;
  link: string;
};

const FeaturedServices = () => {
  const services: Service[] = [
    {
      title: "Dugoročni Najam",
      subtitle: "Privatni uredi za timove ili pojedince",
      price: "od 560€/mj",
      image: longTermImage,
      link: route("longTerm"),
    },
    {
      title: "Dnevni Najam",
      subtitle: "Fleksibilan uredski prostor",
      price: "od 60€/dan",
      image: dayRentImage,
      link: route("dailyRent"),
    },
    {
      title: "Sobe za Sastanke",
      subtitle: "Kapacitet do 8 osoba",
      price: "od 40€/sat",
      image: meetingRoomImage,
      link: route("meetingRooms"),
    },
    {
      title: "Virtualni Ured",
      subtitle: "Poslovna adresa u Desk&Co",
      price: "od 55€/mj",
      image: virtualOfficeImage,
      link: route("virtualOffice"),
    },
    {
      title: "Business Club",
      subtitle: "Coworking membership",
      price: "od 110€/mj",
      image: businessClubImage,
      link: route("businessClub"),
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true"><span className="h-px flex-1 bg-gray-200" /><span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">Ponuda</span><span className="h-px flex-1 bg-gray-200" /></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Naše <span className="font-editorial italic font-medium">usluge</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Od privatnih ureda do coworking prostora - pronađite savršeno rješenje
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-6">
          {/* First Row - 2 items */}
          <div className="grid md:grid-cols-2 gap-6">
            {services.slice(0, 2).map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={service.link}
                  className="group block relative rounded-2xl overflow-hidden h-96 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image */}
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/80 text-sm font-medium mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="text-white font-bold text-2xl mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90 font-semibold">
                        {service.price}
                      </span>
                      <span className="flex items-center gap-2 text-white text-sm font-semibold">
                        Saznaj više
                        <BsArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Second Row - 3 items */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(2).map((service, index) => (
              <motion.div
                key={index + 2}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={service.link}
                  className="group block relative rounded-2xl overflow-hidden h-96 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image */}
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/80 text-sm font-medium mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="text-white font-bold text-2xl mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90 font-semibold">
                        {service.price}
                      </span>
                      <span className="flex items-center gap-2 text-white text-sm font-semibold">
                        Saznaj više
                        <BsArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
