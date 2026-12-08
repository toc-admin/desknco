"use client";

import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { BsBuilding, BsWifi, BsPeople, BsClock } from "react-icons/bs";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { RiCommunityLine } from "react-icons/ri";

type Benefit = {
  icon: IconType;
  title: string;
  description: string;
};

const WhyChooseUs = () => {
  const benefits: Benefit[] = [
    {
      icon: BsBuilding,
      title: "Fleksibilna rješenja",
      description: "Prilagođeno svakoj organizaciji",
    },
    {
      icon: BsWifi,
      title: "Brzi internet",
      description: "1 Gbps veza za sve vaše potrebe",
    },
    {
      icon: BsClock,
      title: "Pristup 24/7",
      description: "Radite kada god vam odgovara",
    },
    {
      icon: HiOutlineLightningBolt,
      title: "Sve uključeno",
      description: "Režije, čišćenje i održavanje",
    },
    {
      icon: RiCommunityLine,
      title: "Poslovna zajednica",
      description: "Networking i poslovne veze",
    },
    {
      icon: BsPeople,
      title: "Profesionalna recepcija",
      description: "Tu smo za sve vaše potrebe",
    },
  ];

  const stats = [
    { number: "2300+", label: "m² prostora" },
    { number: "55", label: "Privatnih ureda" },
    { number: "50+", label: "Zadovoljnih klijenata" },
    { number: "24/7", label: "Dostupnost" },
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-ink mb-4 leading-[1.1]"
          >
            Zašto Desk&Co?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Više od uredskog prostora - prostor gdje se rađaju ideje
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-all"
            >
              <benefit.icon className="w-12 h-12 text-gray-900 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
