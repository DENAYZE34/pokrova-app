import { Eye, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Перевірка особи до першого листа",
    body: "Селфі звіряється з фото профілю ще до того, як можна написати. У великих американських сервісах це лише необов'язковий значок.",
  },
  {
    icon: Lock,
    title: "Безпечний період листування",
    body: "Номери, @нікнейми й посилання приховані, доки ви трохи не поспілкуєтесь. Шахраї найчастіше одразу тягнуть у месенджер.",
  },
  {
    icon: Eye,
    title: "Ціна видно одразу",
    body: "Умови підписки й автопродовження показані до того, як ви заповните анкету. Скасувати можна одним дотиком у профілі.",
  },
  {
    icon: ShieldAlert,
    title: "Дані про віру під вашим контролем",
    body: "Конфесію й частоту відвідування церкви можна приховати з публічного профілю. Кому їх показувати, вирішуєте ви.",
  },
];

export function TrustSection() {
  return (
    <section id="trust" aria-labelledby="trust-heading" className="bg-espresso px-6 py-28 text-cream sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Reveal>
            <p className="text-sm font-medium text-gold">Безпека й довіра</p>
            <h2 id="trust-heading" className="mt-4 text-4xl leading-[1.05] sm:text-6xl">
              Збудовано на помилках, <span className="italic text-gold">які ми вивчили</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">
              Перед запуском ми розібрали скарги користувачів Christian Mingle, eHarmony та ChristianCafe і
              спроєктували Pokrova так, щоб не повторити їхніх проблем.
            </p>
          </Reveal>

          <ul className="grid gap-x-12 sm:grid-cols-2">
            {POINTS.map(({ icon: Icon, title, body }, index) => (
              <Reveal key={title} as="li" delay={index * 0.08} className="border-t border-cream/15 py-8">
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-cream/65">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
