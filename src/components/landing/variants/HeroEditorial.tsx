"use client";

/**
 * Variant A — editorial/luxury: oversized display type carries the whole
 * screen (the Awwwards "editorial" direction — Fraunces at near-poster
 * scale, word-by-word blur-in reveal, a single drawn gold rule), almost no
 * color, generous negative space. The opposite bet from Variant B/C: here
 * the "bright moment" is the typography itself, not a scene or a surface.
 */

import Link from "next/link";
import { motion } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

const WORDS = ["Знайомства", "з", "наміром,", "не", "з", "азартом."];

export function HeroEditorial() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-cream px-6 pb-10 pt-28 sm:px-10 md:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-medium uppercase tracking-[0.25em] text-ink-soft/70"
        >
          Pokrova — простір для свідомих стосунків
        </motion.p>

        <h1 className="font-display mt-6 flex flex-wrap text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.98] tracking-tight text-ink">
          {WORDS.map((word, i) => (
            <motion.span
              key={word + i}
              initial={{ opacity: 0, y: "0.6em", filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className={word === "наміром," ? "mr-[0.3em] italic text-clay-deep" : "mr-[0.3em]"}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left" }}
          className="mt-8 h-px w-full max-w-sm bg-gold/50"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="mt-8 max-w-md text-lg text-ink-soft"
        >
          Платформа для українських християн, які шукають серйозні стосунки. Підтверджені
          профілі, щоденна куратна добірка, простір, де про віру можна говорити чесно.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 flex items-center gap-5"
        >
          <Link href="/onboarding">
            <MagneticButton size="lg">Почати знайомство</MagneticButton>
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink">
            Як це працює →
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-16 flex w-full max-w-6xl items-end justify-end"
      >
        <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-cream shadow-[0_20px_40px_-20px_rgba(43,36,32,0.4)] sm:h-36 sm:w-36">
          <ProfileAvatar name="Марія" seed="editorial-preview" />
        </div>
      </motion.div>
    </section>
  );
}
