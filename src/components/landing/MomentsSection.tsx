"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "@/components/landing/Photo";
import { Reveal } from "@/components/landing/Reveal";
import type { LandingPhotoKey } from "@/components/landing/media";

interface Moment {
  photo: LandingPhotoKey;
  step: string;
  title: string;
  body: string;
}

// Illustrative stages of the product, not testimonials: Pokrova has no
// couples yet, and invented "success stories" would be fabricated reviews.
const MOMENTS: Moment[] = [
  {
    photo: "momentMessage",
    step: "Перше повідомлення",
    title: "Розмова починається з того, що важливо",
    body: "Замість порожнього «привіт» ви відповідаєте на підказку з анкети: про недільний ранок, улюблений псалом чи мрію про родину.",
  },
  {
    photo: "momentCall",
    step: "Перший дзвінок",
    title: "Голос до номера телефону",
    body: "Перші тижні контакти приховані, тож шахраї не витягнуть вас у месенджер. Ви знайомитеся тут, у безпечному просторі.",
  },
  {
    photo: "momentWalk",
    step: "Перша зустріч",
    title: "Коли обоє готові",
    body: "Контактами обмінюються лише взаємно. А якщо все склалося, анкету можна поставити на паузу, а не видаляти.",
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function MomentsSection() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const moment = MOMENTS[active];

  const go = (delta: number) => setActive((current) => (current + delta + MOMENTS.length) % MOMENTS.length);
  const duration = reduceMotion ? 0 : 0.5;

  return (
    <section aria-labelledby="moments-heading" className="px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-clay">Як народжується знайомство</p>
          <h2 id="moments-heading" className="mt-4 text-4xl leading-[1.05] text-ink sm:text-6xl">
            Від першого слова до <span className="italic">першої зустрічі</span>
          </h2>
        </Reveal>

        <div
          className="mt-14 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20"
          role="group"
          aria-roledescription="карусель"
          aria-label="Етапи знайомства"
        >
          <div className="relative aspect-[5/4] overflow-hidden rounded-[32px] bg-cream-deep">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={moment.photo}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE_OUT }}
              >
                <Photo name={moment.photo} sizes="(min-width: 1024px) 55vw, 100vw" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div>
            <p className="font-display text-lg italic text-gold" aria-live="polite">
              {active + 1} / {MOMENTS.length} · {moment.step}
            </p>
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={moment.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration, ease: EASE_OUT }}
              >
                <h3 className="mt-4 text-3xl leading-tight text-ink sm:text-4xl">{moment.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">{moment.body}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Попередній етап"
                className="group flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Наступний етап"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-clay text-cream transition-colors hover:bg-clay-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
              <div className="ml-4 flex gap-2" aria-hidden="true">
                {MOMENTS.map((item, index) => (
                  <span
                    key={item.step}
                    className={`h-px w-8 transition-colors duration-300 ${index === active ? "bg-clay" : "bg-line"}`}
                  />
                ))}
              </div>
            </div>
            <p className="mt-6 text-xs text-ink-soft/70">Ілюстрації етапів, не відгуки користувачів.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
