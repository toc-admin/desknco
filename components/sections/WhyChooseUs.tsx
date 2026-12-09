"use client";

import { useEffect, useRef, useState } from "react";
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
      className="text-6xl md:text-7xl font-light tracking-tight text-gray-900 tabular-nums"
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
    <section className="py-24 md:py-32 bg-white">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Prednosti
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
            Zašto <span className="font-editorial italic font-medium">Desk&Co</span>?
          </h2>
          <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
            Više od uredskog prostora — prostor gdje se rađaju ideje.
          </p>
        </div>

        {/* Stats band */}
        <div className="grid grid-cols-2 lg:grid-cols-4 mb-16 md:mb-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-6 py-6 lg:py-2 border-gray-200 ${
                index % 2 === 1 ? "border-l" : ""
              } ${index > 1 ? "lg:border-l" : ""} ${
                index === 0 ? "pl-0" : ""
              }`}
            >
              <StatNumber value={stat.number} />
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Benefits — typographic list */}
        <div className="border-t border-gray-200 pt-12 md:pt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {benefits.map((benefit) => (
            <div key={benefit.title}>
              <div className="flex items-center gap-3 mb-1.5">
                <benefit.icon className="w-5 h-5 text-gray-400" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
              </div>
              <p className="text-gray-500 pl-8">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
