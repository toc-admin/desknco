"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Nježan whileInView fade SAMO za fotografije — tekst ostaje SSR-vidljiv.
 * Uz prefers-reduced-motion prijelaz traje 0 s, bez vidljivog pomaka.
 */
export default function K4Reveal({ children, className, delay = 0 }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.9, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
