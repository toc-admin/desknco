"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { route } from "@/content/routes";
import { useCountUp } from "@/components/useCountUp";
import heroPoster from "@/assets/images/heroImage.webp";
import officePhoto from "@/assets/images/office.webp";

type Stat = {
  value: string;
  label: string;
  /** Numerički dio za count-up; bez njega vrijednost ostaje statična (npr. "24/7"). */
  countTo?: number;
  suffix?: string;
};

const stats: Stat[] = [
  { value: "55", label: "privatnih ureda", countTo: 55 },
  { value: "2.300 m²", label: "prostora", countTo: 2300, suffix: " m²" },
  { value: "24/7", label: "pristup" },
];

/** 2300 → "2.300" (hr format, deterministički — bez toLocaleString) */
const formatThousands = (n: number) => {
  const rounded = Math.round(n);
  return rounded >= 1000
    ? `${Math.floor(rounded / 1000)}.${String(rounded % 1000).padStart(3, "0")}`
    : `${rounded}`;
};

const StatValue = ({ stat }: { stat: Stat }) => {
  const { ref, value } = useCountUp(stat.countTo ?? 0);
  if (stat.countTo === undefined) return <span>{stat.value}</span>;
  return (
    <span ref={ref}>
      {formatThousands(value)}
      {stat.suffix}
    </span>
  );
};

const SLAT_WIDTH = 40; // px
const SLAT_COUNT = 64; // pokriva do ~2560px širine

/** Deterministički "random" pomak po letvici (bez Math.random — stabilna hidratacija) */
const slatOffset = (i: number) => ((i * 37) % 11) - 5;

const HeroSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const slatsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) setShowVideo(true);
  }, []);

  // Suptilna paralaksa letvica — transform-only, rAF-throttled, pasivno
  useEffect(() => {
    const el = slatsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.transform = `translateX(${-(window.scrollY * 0.02)}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-night"
      aria-label="Desk&Co privatni uredski prostori u Zagrebu"
    >
      {/* Pozadina: rebrasto staklo — 40px letvice, svaka s pomaknutim isječkom blurane fotografije.
          -inset-x-6 ostavlja marginu za paralaksni pomak bez otkrivanja rubova. */}
      <div
        ref={slatsRef}
        className="absolute inset-y-0 -inset-x-6 flex overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        {Array.from({ length: SLAT_COUNT }).map((_, i) => (
          <div
            key={i}
            className="relative h-full shrink-0"
            style={{
              width: `${SLAT_WIDTH}px`,
              backgroundImage: `url(${heroPoster.src})`,
              backgroundSize: "125vw auto",
              backgroundPosition: `calc(${-(i * SLAT_WIDTH)}px + ${slatOffset(
                i
              )}px) center`,
              filter: "blur(22px) brightness(0.34) saturate(0.8)",
              transform: "scaleX(1.25) scaleY(1.1)",
            }}
          />
        ))}
      </div>
      {/* Specularni rubovi letvica (40px ritam) + ukupni ton */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg,
            rgba(255,255,255,0.10) 0px,
            rgba(255,255,255,0.0) 2px,
            rgba(0,0,0,0.0) 16px,
            rgba(0,0,0,0.30) 37px,
            rgba(255,255,255,0.10) ${SLAT_WIDTH}px
          )`,
        }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-night/80 via-night/45 to-night/85"
        aria-hidden="true"
      />

      <div className="relative z-10 shell min-h-screen grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center pt-28 pb-10 lg:pt-24 lg:pb-0">
        {/* Lijevo: chipovi, naslov, CTA, statistika */}
        <div>
          <div className="hero-rise flex flex-wrap gap-2 mb-7">
            <span className="glass-chip rounded-full px-4 py-1.5 text-xs text-cream-dim flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
              Privatni servisirani uredi
            </span>
            <span className="glass-chip rounded-full px-4 py-1.5 text-xs text-cream-dim">
              Zgrada TOZ-a, Zagreb
            </span>
          </div>

          <h1 className="hero-rise [animation-delay:100ms] text-[2.6rem] leading-[1.05] md:text-6xl lg:text-[4.2rem] font-light text-cream tracking-[-0.02em] max-w-xl">
            Ured koji se prilagođava vama.
          </h1>

          <p className="hero-rise [animation-delay:200ms] mt-6 text-base md:text-lg text-cream-dim font-light max-w-md leading-relaxed">
            Opremljeni privatni uredi s recepcijom, sobama za sastanke i
            business clubom — uselite se i radite, sve ostalo je riješeno.
          </p>

          <div className="hero-rise [animation-delay:300ms] mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={route("bookTour")}
              className="bg-moss text-cream font-medium px-7 py-3.5 rounded-full hover:bg-moss-deep hover:brightness-110 active:scale-[0.98]"
            >
              Rezerviraj obilazak
            </Link>
            <Link
              href={route("longTerm")}
              className="glass-panel text-cream font-light px-7 py-3.5 rounded-full hover:bg-white/10 active:scale-[0.98]"
            >
              Pogledaj urede
            </Link>
          </div>

          <dl className="hero-rise [animation-delay:450ms] mt-14 md:mt-20 flex gap-10 md:gap-14">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl md:text-4xl font-light text-cream tracking-tight">
                  <StatValue stat={stat} />
                </dd>
                <dt className="mt-1 text-[11px] uppercase tracking-[0.14em] text-cream-dim/70">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Desno: plutajuća video kartica + glass widget za obilazak */}
        <div className="hero-rise [animation-delay:250ms] relative hidden lg:block">
          <div className="relative h-[74vh] max-h-[720px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
            <Image
              src={officePhoto}
              alt="Privatni ured u Desk&Co prostoru"
              fill
              priority
              sizes="(max-width: 1024px) 0px, 800px"
              className="object-cover"
            />
            {showVideo && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                src="/video/hero.mp4"
                onLoadedData={() => setIsVideoLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  isVideoLoaded ? "opacity-100" : "opacity-0"
                }`}
                aria-label="Video šetnja kroz Desk&Co prostore"
              />
            )}
            <span className="absolute top-4 right-4 glass-chip rounded-full px-3.5 py-1.5 text-xs text-cream flex items-center gap-2 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
              Desk&Co prostori uživo
            </span>
          </div>

          {/* Glass widget: obilasci — tiho lebdenje + jača sjena na hover */}
          <div className="widget-float absolute -left-10 bottom-10 w-72 glass-panel rounded-2xl p-5 shadow-xl shadow-black/40 z-10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/60">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-cream-dim flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Obilasci prostora
              </span>
              <span className="text-xs text-cream-dim/60">Ovaj tjedan</span>
            </div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-cream-dim/70 mb-1">Radnim danom</p>
                <p className="text-2xl text-cream font-light">
                  9:00 <span className="text-cream-dim/50 text-base">do</span> 16:00
                </p>
              </div>
              <span className="bg-moss/30 text-moss-light text-xs px-3 py-1 rounded-full border border-moss-light/30">
                Dostupno
              </span>
            </div>
            <Link
              href={route("bookTour")}
              className="block text-center bg-moss text-cream text-sm font-medium py-3 rounded-xl hover:bg-moss-deep hover:brightness-110 active:scale-[0.98]"
            >
              Rezerviraj svoj termin
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
