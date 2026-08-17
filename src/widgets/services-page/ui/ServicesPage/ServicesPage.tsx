import { Footer, Header } from "@widgets/site-layout";
import { PricingSection } from "@widgets/pricing-section";

import { IntroSection } from "../IntroSection/IntroSection";
import { ServicesAccordion } from "../ServicesAccordion/ServicesAccordion";

export const ServicesPage = () => (
  <>
    <Header />
    <main className="min-h-screen w-full bg-cult-surface">
      <IntroSection />
      <ServicesAccordion />
      <PricingSection />
    </main>
    <Footer id="contact" />
  </>
);
