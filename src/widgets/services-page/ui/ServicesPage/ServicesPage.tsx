import { Footer, Header } from "@widgets/site-layout";

import { IntroSection } from "../IntroSection/IntroSection";
import { PackagesSection } from "../PackagesSection/PackagesSection";
import { ServicesAccordion } from "../ServicesAccordion/ServicesAccordion";

export const ServicesPage = () => (
  <>
    <Header />
    <main className="min-h-screen bg-cult-surface">
      <IntroSection />
      <ServicesAccordion />
      <PackagesSection />
    </main>
    <Footer id="contact" />
  </>
);
