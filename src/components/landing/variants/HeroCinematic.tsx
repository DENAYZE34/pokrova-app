"use client";

/**
 * Variant B — cinematic scene. The background is a real stock video (Pexels,
 * free license, "Couple Having a Date at the Park" by Ron Lach,
 * https://www.pexels.com/video/couple-having-a-date-at-the-park-10602203/,
 * re-encoded to public/video/hero-couple-web.mp4 for size), not an
 * illustration or anything generated — per the user's explicit instruction
 * that the background must be real footage, not AI/drawn visuals. Text sits
 * on a dedicated frosted panel with a strong scrim so it stays readable
 * regardless of what's playing behind it.
 */

import Link from "next/link";
import { motion } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroCinematic() {
  return (
    <section className="relative isolate h-screen w-full overflow-hidden bg-ink">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/pokrova-app/video/hero-couple-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/pokrova-app/video/hero-couple-web.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10" />

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 sm:px-12 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-6xl rounded-[28px] border border-cream/15 bg-ink/45 p-8 backdrop-blur-md sm:p-10"
        >
          <div className="max-w-xl overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl leading-[1.05] text-cream sm:text-5xl md:text-6xl"
            >
              Знайомства
              <br />
              <span className="italic text-[#f3c781]">з наміром</span>, не з азартом.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-5 max-w-md text-base text-cream/90 sm:text-lg"
          >
            Платформа для українських християн, які шукають серйозні стосунки — підтверджені
            профілі, щоденна куратна добірка, простір, де про віру можна говорити чесно.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-7"
          >
            <Link href="/onboarding">
              <MagneticButton size="lg">Почати знайомство</MagneticButton>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.4, duration: 0.5 }, y: { delay: 1.6, duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/70"
      >
        <div className="h-8 w-5 rounded-full border border-cream/50 p-1">
          <div className="h-1.5 w-1.5 rounded-full bg-cream/80" />
        </div>
      </motion.div>
    </section>
  );
}
