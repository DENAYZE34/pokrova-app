import { ArrowRight, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { Photo } from "@/components/landing/Photo";
import { Reveal } from "@/components/landing/Reveal";
import type { LandingPhotoKey } from "@/components/landing/media";
import { cn } from "@/lib/utils";

interface Person {
  photo: LandingPhotoKey;
  name: string;
  details: string;
  faith: string;
}

const PEOPLE: Person[] = [
  { photo: "olena", name: "Олена, 29", details: "Львів", faith: "Греко-католицька церква" },
  { photo: "andriy", name: "Андрій, 33", details: "Київ", faith: "Православна церква України" },
  { photo: "mariia", name: "Марія, 27", details: "Тернопіль", faith: "Євангельська церква" },
  { photo: "taras", name: "Тарас, 35", details: "Вінниця", faith: "Православна церква України" },
];

export function PeopleSection() {
  return (
    <section aria-labelledby="people-heading" className="bg-cream-deep/60 px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-clay">Знайомтеся</p>
            <h2 id="people-heading" className="mt-4 text-4xl leading-[1.05] text-ink sm:text-6xl">
              Люди поруч, які поділяють <span className="italic">ваші цінності</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              Не обмежуйте коло знайомств недільною службою. Українці з різних міст і конфесій, які так само
              шукають стосунків, збудованих на вірі.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ButtonLink href="/onboarding" variant="secondary">
              Подивитися, хто поруч
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {PEOPLE.map((person, index) => (
            <Reveal
              key={person.name}
              as="li"
              delay={index * 0.08}
              className={cn(index % 2 === 1 && "lg:translate-y-12")}
            >
              <TiltCard className="aspect-[3/4]">
                <figure className="relative h-full overflow-hidden rounded-[28px] shadow-[0_28px_56px_-32px_rgba(26,20,18,0.6)]">
                  <Photo name={person.photo} sizes="(min-width: 1024px) 22vw, 45vw" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso/85 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-cream">
                    <p className="flex items-center gap-2 font-display text-2xl">
                      {person.name}
                      <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={2} aria-label="Профіль перевірено" />
                    </p>
                    <p className="mt-1 text-sm text-cream/80">
                      {person.details} · {person.faith}
                    </p>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
        <p className="mt-20 text-xs text-ink-soft/70">Фото та імена в цьому розділі ілюстративні.</p>
      </div>
    </section>
  );
}
