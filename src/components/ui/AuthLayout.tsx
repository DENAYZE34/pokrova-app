import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

interface AuthLayoutProps {
  children: ReactNode;
}

/**
 * Split screen for sign-in and onboarding: the same real Pexels footage as
 * the landing hero on the left (lg+), the form on calm ivory on the right.
 * Replaces the earlier frosted card over a cold sea video, which fought the
 * warm palette.
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_minmax(0,560px)]">
      <aside className="relative hidden overflow-hidden bg-espresso lg:block" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/video/hero-couple-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/video/hero-couple-web.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-espresso/20" />
        <div className="absolute inset-x-0 bottom-0 p-14">
          <div className="ornament-rule w-32" />
          <p className="mt-8 max-w-md font-display text-4xl italic leading-tight text-cream">
            «Любов довготерпить, любов милосердствує»
          </p>
          <p className="mt-3 text-sm text-cream/70">1 Коринтян 13:4</p>
        </div>
      </aside>

      <main className="flex flex-col bg-cream px-6 py-10 sm:px-12">
        <Link href="/" aria-label="Pokrova — на головну" className="self-start">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">{children}</div>
      </main>
    </div>
  );
}
