"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { route } from "@/content/routes";
import heroPoster from "@/assets/images/heroImage.webp";

const stats = [
  { value: "55", label: "privatnih ureda" },
  { value: "2.300 m²", label: "prostora" },
  { value: "24/7", label: "pristup" },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) setShowVideo(true);
  }, []);

  // Pauziraj video izvan viewporta
  useEffect(() => {
    if (!showVideo) return;
    const handleScroll = () => {
      if (videoRef.current) {
        const rect = videoRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (!isVisible && !videoRef.current.paused) {
          videoRef.current.pause();
        } else if (isVisible && videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showVideo]);

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-night"
      aria-label="Desk&Co privatni uredski prostori u Zagrebu"
    >
      {/* Oštar video preko cijelog ekrana — tama dolazi iz gradijenta, ne iz blura */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={heroPoster}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {showVideo && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            src="/video/hero.mp4"
            onLoadedData={() => setIsVideoLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              isVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        {/* Espresso grade: jak slijeva i odozdo, desno diše */}
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/55 to-night/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-night/40" />
      </div>

      <div className="relative z-10 shell min-h-screen flex flex-col justify-end pb-14 pt-28">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-cream-dim mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
            Privatni servisirani uredi · Zgrada TOZ-a, Zagreb
          </p>

          <h1 className="text-[2.8rem] leading-[1.04] md:text-6xl lg:text-[4.6rem] font-light text-cream tracking-[-0.02em]">
            Ured koji se prilagođava vama.
          </h1>

          <p className="mt-6 text-base md:text-lg text-cream-dim font-light max-w-md leading-relaxed">
            Opremljeni privatni uredi s recepcijom, sobama za sastanke i
            business clubom — uselite se i radite.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={route("bookTour")}
              className="bg-moss text-cream font-medium px-7 py-3.5 rounded-full hover:bg-moss-deep transition-colors"
            >
              Rezerviraj obilazak
            </Link>
            <Link
              href={route("longTerm")}
              className="glass-panel text-cream font-light px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
            >
              Pogledaj urede
            </Link>
          </div>
        </div>

        {/* Donji red: statistika lijevo, widget za obilaske desno */}
        <div className="mt-14 flex items-end justify-between gap-8">
          <dl className="flex gap-10 md:gap-14">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl md:text-4xl font-light text-cream tracking-tight">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-[11px] uppercase tracking-[0.14em] text-cream-dim/70">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="hidden md:block w-72 glass-panel rounded-2xl p-5 shadow-xl shadow-black/40">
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
              className="block text-center bg-moss text-cream text-sm font-medium py-3 rounded-xl hover:bg-moss-deep transition-colors"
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
