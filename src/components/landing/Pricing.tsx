"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "1 місяць",
    price: "349",
    period: "/міс",
    total: null,
    featured: false,
  },
  {
    name: "3 місяці",
    price: "249",
    period: "/міс",
    total: "747 грн за 3 місяці",
    featured: true,
  },
  {
    name: "6 місяців",
    price: "199",
    period: "/міс",
    total: "1194 грн за 6 місяців",
    featured: false,
  },
];

const features = [
  "Необмежене листування з підтвердженими профілями",
  "Щоденна куратна добірка анкет",
  "Видимість у пошуку для інших користувачів",
  "Можна скасувати в будь-який момент у профілі",
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-sm font-medium text-clay-deep">Тарифи</p>
          <h1 className="font-display mt-3 text-4xl text-ink">
            Проста ціна, без прихованих умов
          </h1>
          <p className="mt-4 text-ink-soft">
            Перегляд анкет і базова верифікація — безкоштовно. Листування
            відкривається після підтвердження профілю; підписка потрібна лише
            для нього. Умови видно одразу тут, а не після заповнення анкети.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "flex flex-col rounded-2xl border p-6",
                plan.featured
                  ? "border-clay/40 bg-cream-deep/60 shadow-[0_8px_24px_-12px_rgba(161,78,44,0.25)]"
                  : "border-line bg-white/40",
              )}
            >
              {plan.featured && (
                <span className="mb-3 self-start rounded-full bg-clay/10 px-3 py-1 text-xs font-medium text-clay-deep">
                  Найвигідніше
                </span>
              )}
              <p className="text-sm font-medium text-ink-soft">{plan.name}</p>
              <p className="font-display mt-2 flex items-baseline gap-1 text-4xl text-ink">
                {plan.price}
                <span className="text-base font-sans font-normal text-ink-soft">
                  грн{plan.period}
                </span>
              </p>
              {plan.total && (
                <p className="mt-1 text-xs text-ink-soft/70">{plan.total}</p>
              )}
              <ul className="mt-6 flex-1 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep" strokeWidth={1.75} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.featured ? "primary" : "secondary"}
                className="mt-6 w-full"
              >
                Обрати
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-sm text-ink-soft"
        >
          Підписка подовжується автоматично на той самий термін; скасувати
          можна одним дотиком у налаштуваннях профілю до дати продовження.
        </motion.p>
      </div>
    </section>
  );
}
