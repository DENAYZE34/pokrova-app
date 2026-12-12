import { Reveal } from "@/components/landing/Reveal";

const STEPS = [
  {
    title: "Розкажіть про себе без поспіху",
    body: "Спочатку коротка форма: ім'я, вік, місто. Питання про віру, цінності й плани на родину йдуть окремим кроком, у вашому темпі.",
  },
  {
    title: "Підтвердіть, що це справді ви",
    body: "Селфі звіряється з головним фото профілю ще до першого листа. Це обов'язково для всіх, а не значок за бажанням.",
  },
  {
    title: "Отримуйте добірку, а не стрічку",
    body: "Щодня кілька ретельно підібраних анкет замість нескінченного гортання. Менше вибору, більше уваги до кожного.",
  },
  {
    title: "Говоріть по суті",
    body: "Відповідайте на підказки з анкети замість порожнього «привіт». Розмова починається з того, що важливо вам обом.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="bg-cream-deep/60 px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-clay">Як це працює</p>
          <h2 id="how-heading" className="mt-4 text-4xl leading-[1.05] text-ink sm:text-6xl">
            Чотири кроки до <span className="italic">усвідомленого знайомства</span>
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-x-16 sm:grid-cols-2">
          {STEPS.map((step, index) => (
            <Reveal
              key={step.title}
              as="li"
              delay={index * 0.08}
              className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line py-10"
            >
              <span className="font-display text-6xl italic leading-none text-gold" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className="text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
