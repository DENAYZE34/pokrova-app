import Link from "next/link";
import type { Metadata } from "next";
import { SignInForm } from "@/components/auth/SignInForm";
import { AuthCard } from "@/components/ui/AuthCard";
import { LivingBackground } from "@/components/ui/LivingBackground";

export const metadata: Metadata = {
  title: "Увійти — Pokrova",
};

export default function SignInPage() {
  return (
    <div className="relative mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 py-16">
      <LivingBackground />
      <AuthCard>
        <h1 className="font-display text-3xl text-ink">З поверненням</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Увійдіть, щоб продовжити знайомства.
        </p>
        <div className="mt-8">
          <SignInForm />
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          Ще немає акаунта?{" "}
          <Link href="/onboarding" className="text-clay-deep underline">
            Зареєструватися
          </Link>
        </p>
      </AuthCard>
    </div>
  );
}
