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
    <section className="bg-night border-t border-white/10 py-20 md:py-28">
      <div className="shell">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream mb-4">
            Zašto Desk&Co?
          </h2>
          <p className="text-cream-dim font-light text-lg">
            Više od uredskog prostora - prostor gdje se rađaju ideje
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 pb-16 border-b border-white/10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl md:text-5xl font-light text-cream tracking-tight mb-2">
                {stat.number}
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream-dim/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
              className="glass-panel rounded-2xl p-7 transition-all duration-300 hover:border-white/20 hover:translate-y-[-2px]"
            >
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-moss/20 mb-5">
                <benefit.icon className="w-5 h-5 text-moss-light" />
              </span>
              <h3 className="text-xl font-light text-cream mb-1.5">
                {benefit.title}
              </h3>
              <p className="text-cream-dim font-light">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
