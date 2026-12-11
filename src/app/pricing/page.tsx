import type { Metadata } from "next";
import { Header } from "@/components/landing/Header";
import { Pricing } from "@/components/landing/Pricing";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Тарифи — Pokrova",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-10">
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
