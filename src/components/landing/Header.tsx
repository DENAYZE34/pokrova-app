import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group relative py-1 text-ink-soft transition-colors hover:text-ink">
      {children}
      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-clay transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          <NavLink href="/how-it-works">Як це працює</NavLink>
          <NavLink href="/safety">Безпека</NavLink>
          <NavLink href="/pricing">Тарифи</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/sign-in" className="hidden text-sm text-ink-soft hover:text-ink sm:block">
            Увійти
          </Link>
          <Link href="/onboarding">
            <Button size="sm">Приєднатися</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
