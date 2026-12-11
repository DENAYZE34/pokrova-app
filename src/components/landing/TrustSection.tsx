"use client";

import { motion } from "motion/react";
import { Eye, Lock, ShieldAlert, ShieldCheck } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Верифікація — умова входу, не бейджик",
    body: "Жоден з американських конкурентів, яких ми вивчали, не робить перевірку особи обов'язковою до переписки. У нас це перший крок.",
  },
  {
    icon: Eye,
    title: "Ціна видно одразу",
    body: "Умови підписки й автопродовження показані до того, як ви заповните анкету — не після. Відмінити можна одним дотиком у профілі.",
  },
  {
    icon: ShieldAlert,
    title: "Сторінка про реальні схеми шахрайства",
    body: "Окремий, завжди актуальний розділ з прикладами того, як саме намагаються обманути — адаптований під українські реалії, не перекладений з англійської.",
  },
  {
    icon: Lock,
    title: "Дані про віру — під вашим контролем",
    body: "Конфесію й частоту відвідування церкви можна приховати з публічного профілю. Це чутливі дані, і рішення, кому їх показувати, ваше.",
  },
];

export function TrustSection() {
  return (
    <section id="trust" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-sm font-medium text-sage-deep">
            Безпека й довіра
          </p>
          <h2 className="font-display mt-3 text-4xl text-ink">
            Збудовано на помилках, які ми вивчили в інших
          </h2>
          <p className="mt-4 text-ink-soft">
            Перед запуском ми розібрали скарги реальних користувачів
            eHarmony, Christian Mingle та ChristianCafe — і спроєктували
            Pokrova так, щоб не повторювати ці ж проблеми.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-line bg-white/70 p-7 transition-shadow hover:shadow-[0_24px_48px_-28px_rgba(43,36,32,0.3)]"
            >
              <point.icon className="h-6 w-6 text-sage-deep" strokeWidth={1.75} />
              <h3 className="font-display mt-4 text-xl text-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                {point.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
