"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { BsArrowRight } from "react-icons/bs";
import { useRef, useState, useEffect } from "react";
import { route } from "@/content/routes";
import heroPoster from "@/assets/images/heroImage.webp";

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
      {/* Background Video with Parallax */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        {/* Poster first for fast LCP */}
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl">
        <div className="hero-rise [animation-delay:150ms]">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
            Desk&Co TOZ
          </span>
        </div>

        <h1 className="hero-rise [animation-delay:280ms] text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Uredski prostori stvoreni za produktivnost
        </h1>

        <p className="hero-rise [animation-delay:420ms] text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
          Privatni, opremljeni uredi u povijesnoj zgradi TOZ-a, s recepcijom i pristupom business clubu
        </p>

        <div className="hero-rise [animation-delay:560ms] flex flex-col sm:flex-row gap-4 justify-center items-center">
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

        {/* Trust row */}
        <p className="hero-rise [animation-delay:700ms] mt-8 text-sm text-white/80">
          ★ 4,9 na Googleu · 50+ tvrtki · Useljenje odmah
        </p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-label="Scroll down indicator"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-white/50 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
