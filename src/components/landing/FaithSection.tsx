import { Photo } from "@/components/landing/Photo";
import { Reveal } from "@/components/landing/Reveal";

const BENEFITS = [
  {
    numeral: "I",
    title: "Віра — у центрі анкети",
    body: "Конфесія, як часто ви буваєте в церкві, що для вас означає родина. Ви розповідаєте про віру так, як відчуваєте її самі, без ярликів.",
  },
  {
    numeral: "II",
    title: "Люди, які шукають серйозного",
    body: "Pokrova не для того, щоб гортати. Щодня кілька людей, підібраних за цінностями, і простір, щоб познайомитися неквапливо.",
  },
  {
    numeral: "III",
    title: "Довіра, яку видно",
    body: "Кожен профіль проходить перевірку селфі до першого повідомлення. Контакти відкриваються лише тоді, коли ви обоє готові.",
  },
];

export function FaithSection() {
  return (
    <section aria-labelledby="faith-heading" className="px-6 py-28 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Photo name="faith" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div className="absolute -bottom-10 -right-4 aspect-square w-[42%] overflow-hidden rounded-[24px] border-[6px] border-cream shadow-[0_30px_60px_-30px_rgba(26,20,18,0.55)] sm:-right-10">
            <Photo name="community" sizes="(min-width: 1024px) 20vw, 40vw" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-medium text-clay">Створено для віруючих</p>
            <h2 id="faith-heading" className="mt-4 text-4xl leading-[1.05] text-ink sm:text-6xl">
              Знайомство, у якому не треба <span className="italic">поступатися вірою</span>
            </h2>
          </Reveal>

          <ol className="mt-12 space-y-10">
            {BENEFITS.map((benefit, index) => (
              <Reveal
                key={benefit.title}
                as="li"
                delay={0.1 + index * 0.08}
                className="grid grid-cols-[3.5rem_1fr] gap-5 border-t border-line pt-8"
              >
                <span className="font-display text-4xl italic leading-none text-gold" aria-hidden="true">
                  {benefit.numeral}
                </span>
                <div>
                  <h3 className="text-2xl text-ink">{benefit.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{benefit.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
