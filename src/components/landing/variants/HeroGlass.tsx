"use client";

/**
 * Variant C — quiet glass: a frosted panel over a slow-drifting, desaturated
 * aurora (motion that reads as "alive" without being loud — the loop is ~9s
 * long), with one kinetic word cycling in the headline. Closest to
 * tools/glisse's material language; the bright moment is the drifting color
 * behind the glass, kept soft enough to never compete with the text on it.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";

const CYCLE_WORDS = ["наміром", "вірою", "повагою", "спільниною"];

export function HeroGlass() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % CYCLE_WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#f5efe2] px-6 py-24">
      <motion.div
        aria-hidden
        className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-clay/25 blur-3xl"
        animate={{ x: [0, 60, -20, 0], y: [0, 40, 10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-48 right-[-10rem] h-[36rem] w-[36rem] rounded-full bg-sage/20 blur-3xl"
        animate={{ x: [0, -50, 20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { duration: 0.7 },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
          }}
          className="rounded-[36px] border border-white/60 bg-white/50 p-10 shadow-[0_40px_90px_-40px_rgba(43,36,32,0.35)] backdrop-blur-xl sm:p-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-medium text-ink-soft">
            Pokrova
          </span>

          <h1 className="font-display mt-6 text-4xl leading-[1.08] text-ink sm:text-6xl">
            Знайомства з{" "}
            <span className="relative inline-block align-baseline text-clay-deep">
              <AnimatePresence mode="wait">
                <motion.span
                  key={CYCLE_WORDS[wordIndex]}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block italic"
                >
                  {CYCLE_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            , не з азартом.
          </h1>

          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Платформа для українських християн, які шукають серйозні стосунки. Підтверджені
            профілі, щоденна куратна добірка, простір, де про віру можна говорити чесно.
          </p>

          <div className="mt-8 flex items-center gap-5">
            <Link href="/onboarding">
              <MagneticButton size="lg">Почати знайомство</MagneticButton>
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink">
              Як це працює →
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.7, delay: 0.3 },
            scale: { duration: 0.7, delay: 0.3 },
            rotate: { duration: 0.7, delay: 0.3 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
          }}
          className="mx-auto w-64 rounded-[28px] border border-white/60 bg-white/70 p-4 shadow-[0_30px_60px_-25px_rgba(43,36,32,0.35)] backdrop-blur-xl"
        >
          <div className="relative mb-3 h-56 w-full overflow-hidden rounded-2xl">
            <ProfileAvatar name="Марія" seed="glass-preview" />
            <div className="absolute right-2 top-2">
              <VerifiedBadge />
            </div>
          </div>
          <p className="font-display text-lg text-ink">Марія, 29</p>
          <p className="text-sm text-ink-soft">Львів · Греко-католичка</p>
        </motion.div>
      </div>
    </section>
  );
}
