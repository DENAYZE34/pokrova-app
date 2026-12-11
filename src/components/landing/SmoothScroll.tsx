"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Inertial scroll for the landing page only — the app shell (discover,
 * messages, forms) keeps native scroll, where instant jumps to focused
 * inputs and list items matter more than glide.
 */
export function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let frame: number;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
