"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { route } from "@/content/routes";
import heroPoster from "@/assets/images/heroImage.webp";

const stats = [
  { value: "2.300 m²", label: "uredskog prostora" },
  { value: "55", label: "privatnih ureda" },
  { value: "24/7", label: "pristup prostoru" },
  { value: "1 Gbps", label: "internet" },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) {
      setShowVideo(true);
    }
  }, []);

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
      className="bg-white pt-36 md:pt-44 pb-16 md:pb-24"
      aria-label="Desk&Co privatni uredski prostori u Zagrebu"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.98] text-ink max-w-5xl">
          Uredi koji rade za vas.
        </h1>

        <div className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed">
            Privatni, potpuno opremljeni uredi u zgradi TOZ-a — s recepcijom,
            sobama za sastanke i business clubom. Uselite se i radite, sve
            ostalo je riješeno.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href={route("bookTour")}
              className="bg-ink text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-black transition-colors"
            >
              Rezerviraj obilazak
            </Link>
            <Link
              href={route("longTerm")}
              className="text-ink font-semibold text-base underline underline-offset-4 decoration-gray-300 hover:decoration-ink transition-colors"
            >
              Pogledaj cijene
            </Link>
          </div>
        </div>

        <div className="relative mt-12 md:mt-16 aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
          <Image
            src={heroPoster}
            alt="Desk&Co uredski prostori u zgradi TOZ-a"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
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
              aria-hidden="true"
            />
          )}
        </div>

        <dl className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-y-8 border-t border-gray-200 pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl md:text-4xl font-bold text-ink tracking-tight">
                {stat.value}
              </dd>
              <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default HeroSection;
