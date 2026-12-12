"use client";

/**
 * Cinematic hero. The background is a real stock video (Pexels, free license,
 * "Couple Having a Date at the Park" by Ron Lach,
 * https://www.pexels.com/video/couple-having-a-date-at-the-park-10602203/,
 * re-encoded to public/video/hero-couple-web.mp4) — the user explicitly asked
 * for real footage here, not AI/drawn visuals. Structure follows Christian
 * Mingle's hero (promise + start with e-mail), styled as light-luxury editorial.
 */

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Lock, ShieldCheck, Sparkle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const PROMISES = [
  { icon: ShieldCheck, text: "Кожна анкета перевірена селфі" },
  { icon: Sparkle, text: "До 7 анкет на день, не нескінченна стрічка" },
  { icon: Lock, text: "Безпечний період листування" },
];

export function HeroCinematic() {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : delay, ease: EASE_OUT },
  });

  return (
    <section aria-label="Pokrova — знайомства для християн" className="relative isolate min-h-[100svh] w-full overflow-hidden bg-espresso">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        poster="/video/hero-couple-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video/hero-couple-web.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-espresso/85 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-14 pt-32 sm:pb-20">
        <div className="max-w-2xl">
          <motion.p {...rise(0.1)} className="flex items-center gap-3 text-sm text-gold">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            Християнська спільнота знайомств для українців
          </motion.p>

          <motion.h1
            {...rise(0.25)}
            className="mt-6 text-5xl leading-[0.98] text-cream sm:text-7xl lg:text-[5.5rem]"
          >
            Любов, яку <span className="italic text-gold">веде віра</span>.
          </motion.h1>

          <motion.p {...rise(0.45)} className="mt-6 max-w-lg text-lg leading-relaxed text-cream/85">
            Pokrova допомагає зустріти людину, яка поділяє ваші цінності й готова до серйозних стосунків.
            Справжні люди, перевірені профілі, розмови по суті.
          </motion.p>

          <motion.form
            {...rise(0.6)}
            action="/onboarding"
            method="get"
            className="mt-9 flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="hero-email" className="sr-only">
              Ваша електронна пошта
            </label>
            <input
              id="hero-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Ваша електронна пошта"
              className="h-14 flex-1 rounded-full border border-cream/25 bg-cream/10 px-6 text-base text-cream placeholder:text-cream/55 backdrop-blur-sm transition-colors focus:border-gold focus:bg-cream/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            />
            <Button type="submit" size="lg" variant="light" className="h-14">
              Почати безкоштовно
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </motion.form>
          <motion.p {...rise(0.7)} className="mt-3 pl-6 text-xs text-cream/60">
            Реєстрація безкоштовна. Умови підписки видно до оплати, без прихованих списань.
          </motion.p>
        </div>

        <motion.ul
          {...rise(0.85)}
          className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-6 text-sm text-cream/80 sm:flex-row sm:gap-10"
        >
          {PROMISES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
              {text}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
