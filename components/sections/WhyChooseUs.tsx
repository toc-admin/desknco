"use client";

import { useEffect, useRef, useState } from "react";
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

/**
 * Count-up stat number. SSR-safe: initial render is the final value, so the
 * HTML is always correct without JS. On intersection (once), it counts up
 * from 0 with rAF. Reduced motion or non-numeric values stay static.
 */
const StatNumber = ({ value }: { value: string }) => {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const match = /^(\d+)([^\d]*)$/.exec(value);
    if (!match || value.includes("/")) return; // e.g. "24/7" stays static

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${Math.round(eased * target)}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="text-5xl md:text-6xl font-bold text-gray-900 mb-2 tabular-nums"
    >
      {display}
    </div>
  );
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
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true"><span className="h-px flex-1 bg-gray-200" /><span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">Prednosti</span><span className="h-px flex-1 bg-gray-200" /></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Zašto <span className="font-editorial italic font-medium">Desk&Co</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Više od uredskog prostora - prostor gdje se rađaju ideje
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <StatNumber value={stat.number} />
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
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
