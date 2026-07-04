import { BottomCta } from '../BottomCta/BottomCta';
import { Footer } from '../Footer/Footer';
import { Header } from '../Header/Header';
import { Hero } from '../Hero/Hero';
import { PricingSection } from '../PricingSection/PricingSection';
import { ProcessSection } from '../ProcessSection/ProcessSection';
import { TrustSection } from '../TrustSection/TrustSection';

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
