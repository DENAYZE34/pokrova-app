import Link from "next/link";
import type { Metadata } from "next";
import { SignInForm } from "@/components/auth/SignInForm";
import { AuthLayout } from "@/components/ui/AuthLayout";

export const metadata: Metadata = {
  title: "Увійти — Pokrova",
};

export default function SignInPage() {
  return (
    <AuthLayout>
      <h1 className="text-5xl leading-tight text-ink">З поверненням</h1>
      <p className="mt-3 text-ink-soft">Увійдіть, щоб продовжити знайомства.</p>
      <div className="mt-10">
        <SignInForm />
      </div>
      <p className="mt-8 text-sm text-ink-soft">
        Ще немає анкети?{" "}
        <Link href="/onboarding" className="font-medium text-clay underline-offset-4 hover:underline">
          Створити безкоштовно
        </Link>
      </p>
    </AuthLayout>
  );
}
