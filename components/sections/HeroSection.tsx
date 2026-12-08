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
        <div className="absolute inset-0 bg-gradient-to-b from-pine/75 via-ink/45 to-pine/80"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-brass/50 rounded-full text-paper text-sm font-medium mb-6">
            Desk&Co · Zgrada TOZ-a od 1937.
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-display font-medium text-4xl md:text-7xl lg:text-8xl text-paper mb-6 leading-[1.05] tracking-tight"
        >
          Uredski prostori stvoreni za produktivnost
        </motion.h1>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
        >
          Privatni, opremljeni uredi u povijesnoj zgradi TOZ-a, s recepcijom i pristupom business clubu
        </motion.p>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href={route("bookTour")}>
            <button
              className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2"
              aria-label="Rezerviraj obilazak ureda"
            >
              Rezerviraj Obilazak
              <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href={route("contact")}>
            <button
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all"
              aria-label="Kontaktirajte Desk&Co"
            >
              Kontaktirajte nas
            </button>
          </Link>
        </motion.div>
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
