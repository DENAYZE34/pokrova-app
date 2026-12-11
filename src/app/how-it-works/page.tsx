import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Як це працює — Pokrova",
};

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-10">
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
