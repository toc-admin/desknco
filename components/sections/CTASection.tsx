"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { route } from "@/content/routes";
import { BsArrowRight } from "react-icons/bs";

const CTASection = () => {
  return (
    <section className="bg-night py-20 md:py-28">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass-panel rounded-3xl overflow-hidden px-6 py-16 md:px-16 md:py-24 text-center"
        >
          {/* Tihe letvice + meki moss sjaj */}
          <div
            className="absolute inset-0 texture-slats opacity-50"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(640px circle at 50% 0%, rgba(61, 91, 69, 0.4), transparent 70%)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream mb-6">
              Spremni ste za svoj novi ured?
            </h2>

            <p className="text-lg md:text-xl text-cream-dim font-light mb-10 max-w-2xl mx-auto">
              Rezervirajte besplatan obilazak i otkrijte kako Desk&Co može biti
              savršeno mjesto za rast vašeg tima
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link
                href={route("bookTour")}
                className="group inline-flex items-center gap-2 bg-moss text-cream font-medium px-7 py-3.5 rounded-full hover:bg-moss-deep hover:brightness-110 active:scale-[0.98]"
              >
                Rezervirajte obilazak
                <BsArrowRight
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={route("contact")}
                className="glass-panel text-cream font-light px-7 py-3.5 rounded-full hover:bg-white/10 active:scale-[0.98]"
              >
                Kontaktirajte nas
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="mt-12 pt-10 border-t border-white/10">
              <p className="text-cream-dim/70 text-sm mb-4">
                Ili nas kontaktirajte direktno
              </p>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center text-cream-dim">
                <a
                  href="mailto:recepcija@desknco.com"
                  className="hover:text-cream transition-colors"
                >
                  recepcija@desknco.com
                </a>
                <span className="hidden sm:inline text-cream-dim/40">|</span>
                <a
                  href="tel:+38517730093"
                  className="hover:text-cream transition-colors"
                >
                  +385 1 7730 093
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
