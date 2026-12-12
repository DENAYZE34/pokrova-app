import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

export const metadata: Metadata = {
  title: "Реєстрація — Pokrova",
};

const MAX_EMAIL_LENGTH = 254;

interface OnboardingPageProps {
  searchParams: Promise<{ email?: string | string[] }>;
}

// ?email= comes from the landing hero form. It only prefills the field; the
// real validation still happens in signUpSchema on submit.
export default async function OnboardingPage({ searchParams }: OnboardingPageProps) {
  const { email } = await searchParams;
  const initialEmail = typeof email === "string" ? email.trim().slice(0, MAX_EMAIL_LENGTH) : "";
  return <OnboardingFlow initialEmail={initialEmail} />;
}
