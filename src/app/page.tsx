import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { FaithSection } from "@/components/landing/FaithSection";
import { PeopleSection } from "@/components/landing/PeopleSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MomentsSection } from "@/components/landing/MomentsSection";
import { TrustSection } from "@/components/landing/TrustSection";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { SmoothScroll } from "@/components/landing/SmoothScroll";

// Section order follows Christian Mingle's landing (promise → built for
// believers → meet local singles), extended with how-it-works, product
// moments and safety, ending on the same e-mail start as the hero.
export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <Header overlay />
      <main className="flex-1">
        <Hero />
        <FaithSection />
        <PeopleSection />
        <HowItWorks />
        <MomentsSection />
        <TrustSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
