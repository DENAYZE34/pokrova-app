import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-ink-soft">
            Простір для свідомих стосунків.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          <Link href="/safety" className="hover:text-ink">
            Безпека
          </Link>
          <Link href="/privacy" className="hover:text-ink">
            Приватність
          </Link>
          <Link href="/terms" className="hover:text-ink">
            Умови використання
          </Link>
          <Link href="/support" className="hover:text-ink">
            Підтримка
          </Link>
        </nav>
      </div>
    </footer>
  );
}
