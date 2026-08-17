import { Footer, Header } from "@widgets/site-layout";
import { PricingSection } from "@widgets/pricing-section";

import { BottomCta } from "../BottomCta/BottomCta";
import { Hero } from "../Hero/Hero";
import { ProcessSection } from "../ProcessSection/ProcessSection";
import { TrustSection } from "../TrustSection/TrustSection";

export const MainPage = () => (
  <>
    <Header />
    <main className="min-h-screen w-full bg-white">
      <Hero />
      <TrustSection />
      <ProcessSection />
      <PricingSection />
      <BottomCta />
    </main>
    <Footer />
  </>
);
