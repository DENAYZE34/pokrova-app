import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const LINKS = [
  { href: "/how-it-works", label: "Як це працює" },
  { href: "/safety", label: "Безпека" },
  { href: "/pricing", label: "Тарифи" },
  { href: "/privacy", label: "Приватність" },
  { href: "/terms", label: "Умови використання" },
  { href: "/support", label: "Підтримка" },
];

export function Footer() {
  return (
    <footer className="border-t border-line px-6 pb-10 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 leading-relaxed text-ink-soft">
              Простір для свідомих стосунків українців, для яких віра важлива.
            </p>
          </div>
          <nav aria-label="Нижня навігація" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-ink-soft transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-soft/70 sm:flex-row sm:justify-between">
          <p>© 2026 Pokrova</p>
          <p>Ми не проводимо перевірку кримінального минулого. Будь ласка, дотримуйтеся порад з безпеки.</p>
        </div>
      </div>
    </footer>
  );
}
