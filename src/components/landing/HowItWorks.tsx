"use client";

import { motion } from "motion/react";
import { MessageCircleHeart, ScrollText, Sparkle, UserCheck } from "lucide-react";

const steps = [
  {
    icon: ScrollText,
    title: "Розкажіть про себе — без поспіху",
    body: "Коротка форма спочатку: ім'я, вік, місто. Питання про віру, цінності й плани на родину йдуть окремим, непримусовим кроком.",
  },
  {
    icon: UserCheck,
    title: "Підтвердіть, що це справді ви",
    body: "Фотоселфі звіряється з головним фото профілю ще до того, як можна почати листування. Це обов'язково, не опція.",
  },
  {
    icon: Sparkle,
    title: "Отримуйте добірку, а не стрічку",
    body: "Щодня — кілька ретельно підібраних анкет замість нескінченного свайпу. Менше вибору, більше уваги до кожного.",
  },
  {
    icon: MessageCircleHeart,
    title: "Говоріть по суті",
    body: "Відповідайте на конкретні підказки замість порожнього 'привіт' — розмова починається з того, що вже важливо для вас обох.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream-deep/60 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-sm font-medium text-clay-deep">Як це працює</p>
          <h2 className="font-display mt-3 text-4xl text-ink">
            Чотири кроки до усвідомленого знайомства
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                <step.icon className="h-5 w-5 text-clay-deep" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-soft/60">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-1 text-xl text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
