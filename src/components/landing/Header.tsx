"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/how-it-works", label: "Як це працює" },
  { href: "/safety", label: "Безпека" },
  { href: "/pricing", label: "Тарифи" },
];

const SOLID_AFTER_PX = 24;

interface HeaderProps {
  /** Transparent over a dark full-bleed hero until the page scrolls. */
  overlay?: boolean;
}

export function Header({ overlay = false }: HeaderProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SOLID_AFTER_PX));

  const onDark = overlay && !scrolled;

  return (
    <motion.header
      className={cn(
        "z-40 transition-[background-color,border-color,color] duration-300",
        overlay ? "fixed inset-x-0 top-0" : "sticky top-0",
        onDark
          ? "border-b border-transparent bg-transparent"
          : "border-b border-line/70 bg-cream/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="Pokrova — на головну" className={cn(onDark && "[&_img]:brightness-0 [&_img]:invert [&_span]:text-cream")}>
          <Logo />
        </Link>
        <nav aria-label="Основна навігація" className="hidden items-center gap-9 text-sm md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative py-1 transition-colors",
                onDark ? "text-cream/80 hover:text-cream" : "text-ink-soft hover:text-ink",
              )}
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/sign-in"
            className={cn(
              "hidden text-sm transition-colors sm:block",
              onDark ? "text-cream/80 hover:text-cream" : "text-ink-soft hover:text-ink",
            )}
          >
            Увійти
          </Link>
          <ButtonLink href="/onboarding" size="sm" variant={onDark ? "light" : "primary"}>
            Створити анкету
          </ButtonLink>
        </div>
      </div>
    </motion.header>
  );
}
