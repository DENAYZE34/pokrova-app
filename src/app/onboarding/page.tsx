import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

export const metadata: Metadata = {
  title: "Реєстрація — Pokrova",
};

export default function OnboardingPage() {
  return <OnboardingFlow />;
}
