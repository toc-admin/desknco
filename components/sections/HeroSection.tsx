"use client";

import Link from "next/link";
import Image from "next/image";
import { BsArrowRight, BsTelephone } from "react-icons/bs";
import { useRef, useState, useEffect } from "react";
import { route } from "@/content/routes";
import heroPoster from "@/assets/images/heroImage.webp";

const HEADLINE_WORDS = ["Uredski", "prostori", "stvoreni", "za", "produktivnost"];

const stats = [
  { value: "55", label: "privatnih ureda" },
  { value: "2.300 m²", label: "prostora" },
  { value: "24/7", label: "pristup" },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Mount video on the client only, respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) {
      setShowVideo(true);
    }
  }, []);

  // Pause video when scrolled out of view for performance
  useEffect(() => {
    if (!showVideo) return;

    const handleScroll = () => {
      if (videoRef.current) {
        const rect = videoRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (!isVisible && !videoRef.current.paused) {
          videoRef.current.pause();
        } else if (isVisible && videoRef.current.paused) {
          videoRef.current.play().catch(() => {
            // Autoplay was prevented, video will show poster
          });
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showVideo]);

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section - Desk&Co privatni uredski prostori u Zagrebu"
    >
      {/* Pozadina: poster + video, spori "dišući" zoom preko CSS-a */}
      <div className="absolute inset-0 hero-breathe" aria-hidden="true">
        <Image
          src={heroPoster}
          alt="Desk&Co uredski prostori u zgradi TOZ-a"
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
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              isVideoLoaded ? "opacity-100" : "opacity-0"
            }`}
            aria-label="Desk&Co uredski prostori u zgradi TOZ-a"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75"></div>
      </div>

      {/* Sadržaj: lijevo poravnat, u dijagonali s widgetom dolje desno */}
      <div className="relative z-10 w-[min(92%,1800px)] mx-auto text-left pb-28 md:pb-24">
        <div className="hero-rise [animation-delay:100ms]">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
            Desk&Co · Zgrada TOZ-a od 1937.
          </span>
        </div>

        {/* Naslov se otkriva riječ po riječ */}
        <h1 className="max-w-3xl text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.05]">
          {HEADLINE_WORDS.map((word, i) => (
            <span
              key={word}
              className={`hero-rise inline-block ${
                i === HEADLINE_WORDS.length - 1 ? "font-editorial italic font-medium" : ""
              }`}
              style={{ animationDelay: `${220 + i * 90}ms` }}
            >
              {word}
              {i < HEADLINE_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>

        <p className="hero-rise [animation-delay:700ms] text-lg md:text-xl text-white/90 mb-9 max-w-xl">
          Privatni, opremljeni uredi u povijesnoj zgradi TOZ-a, s recepcijom i pristupom business clubu
        </p>

        <div className="hero-rise [animation-delay:820ms] flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <Link href={route("bookTour")}>
            <button
              className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 active:scale-[0.98] transition-all duration-300 flex items-center gap-2"
              aria-label="Rezerviraj obilazak ureda"
            >
              Rezerviraj Obilazak
              <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href={route("contact")}>
            <button
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black active:scale-[0.98] transition-all duration-300"
              aria-label="Kontaktirajte Desk&Co"
            >
              Kontaktirajte nas
            </button>
          </Link>
        </div>

        <p className="hero-rise [animation-delay:940ms] mt-7 text-sm text-white/80">
          ★ 4,9 na Googleu · 50+ tvrtki · Useljenje odmah
        </p>
      </div>

      {/* Donji rub heroja: statistika lijevo, widget za obilaske desno */}
      <div className="absolute inset-x-0 bottom-0 z-10 hero-rise [animation-delay:1100ms]">
        <div className="mx-auto w-[min(92%,1800px)] pb-6 flex items-end justify-between gap-6">
          <dl className="hidden md:flex">
            {stats.map((stat) => (
              <div key={stat.label} className="pl-8 ml-8 border-l border-white/15 first:pl-0 first:ml-0 first:border-0">
                <dd className="text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </dd>
                <dt className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-white/60">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="hidden lg:block w-72 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white/80">Obilasci prostora</span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 text-white/90 border border-white/20">
                Dostupno
              </span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] text-white/60 mb-0.5">Radnim danom</p>
                <p className="text-xl text-white font-semibold">9:00 – 16:00</p>
              </div>
              <a
                href="tel:+38517730093"
                aria-label="Nazovite Desk&Co"
                onClick={() =>
                  window.dataLayer?.push({ event: "phone_click", location: "hero_widget" })
                }
                className="w-10 h-10 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
              >
                <BsTelephone />
              </a>
            </div>
            <Link
              href={route("bookTour")}
              className="block text-center bg-white text-black text-sm font-semibold py-3 rounded-xl hover:bg-gray-100 active:scale-[0.98] transition-all"
            >
              Rezerviraj svoj termin
            </Link>
          </div>
        </div>

        {/* Scroll indikator */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden md:block" aria-hidden="true">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full hero-scroll-dot" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
