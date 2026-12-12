import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/landing/Reveal";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="px-6 py-28 sm:py-36">
      <Reveal className="mx-auto max-w-3xl text-center">
        <div className="ornament-rule mx-auto w-40" aria-hidden="true" />
        <h2 id="cta-heading" className="mt-10 text-5xl leading-[1.02] text-ink sm:text-7xl">
          Pokrova: <span className="italic">віра веде сюди</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          Створіть анкету за кілька хвилин. Перегляд і верифікація безкоштовні, а за що доведеться платити, ви
          побачите заздалегідь.
        </p>
        <form action="/onboarding" method="get" className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row">
          <label htmlFor="cta-email" className="sr-only">
            Ваша електронна пошта
          </label>
          <input
            id="cta-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Ваша електронна пошта"
            className="h-14 flex-1 rounded-full border border-ink/15 bg-white px-6 text-base text-ink placeholder:text-ink-soft/50 transition-colors focus:border-clay focus:outline-none focus-visible:ring-2 focus-visible:ring-clay/20"
          />
          <Button type="submit" size="lg" className="h-14">
            Створити анкету
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden="true" />
          </Button>
        </form>
      </Reveal>
    </section>
  );
}
