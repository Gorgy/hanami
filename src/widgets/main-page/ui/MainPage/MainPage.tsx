import { Footer, Header } from "@widgets/site-layout";

import { BottomCta } from "../BottomCta/BottomCta";
import { Hero } from "../Hero/Hero";
import { PricingSection } from "../PricingSection/PricingSection";
import { ProcessSection } from "../ProcessSection/ProcessSection";
import { TrustSection } from "../TrustSection/TrustSection";

export const MainPage = () => (
  <>
    <Header />
    <main className="min-h-screen bg-white">
      <Hero />
      <TrustSection />
      <ProcessSection />
      <PricingSection />
      <BottomCta />
    </main>
    <Footer />
  </>
);
