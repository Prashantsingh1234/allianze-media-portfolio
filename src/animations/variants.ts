import type { Variants } from "framer-motion";

import { duration, ease, stagger } from "@/animations/motion";

// Re-export the central tokens so `@/animations/variants` is a one-stop barrel.
export { duration, ease, spring, stagger } from "@/animations/motion";

/** Back-compat aliases (older imports referenced these directly). */
export const easePremium = ease.premium;
export const easeOut = ease.out;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slower, ease: ease.premium },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.hero, ease: ease.premium } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slower, ease: ease.premium },
  },
};

/** Soft blur-in for hero-grade headlines and feature media. */
export const blurUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: duration.hero, ease: ease.premium },
  },
};

/** Spring-based entrance for cards and tactile elements. */
export const springUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 220, damping: 24, mass: 0.6 },
  },
};

/** Masked line/word rise used for hero-grade headline reveals. */
export const maskRise: Variants = {
  hidden: { y: "110%", opacity: 0, filter: "blur(10px)" },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: duration.hero, ease: ease.premium },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger.medium,
      delayChildren: stagger.medium,
    },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger.small,
      delayChildren: stagger.medium,
    },
  },
};
