"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Render as <li> when the reveal is a list item (a <div> inside <ol>/<ul> is invalid). */
  as?: "div" | "li";
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

// initial is constant (not derived from useReducedMotion, which is null on the
// server) so SSR and hydration agree; reduced motion only zeroes the duration.
export function Reveal({ children, className, delay = 0, y = 18, as = "div" }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  );
}
