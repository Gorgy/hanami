import { Footer, Header } from '@widgets/site-layout';

import { CasesGallery } from '../CasesGallery/CasesGallery';
import { CasesIntro } from '../CasesIntro/CasesIntro';

import styles from './CasesPage.module.scss';

export const CasesPage = () => (
  <>
    <Header />
    <main className={`w-full bg-cult-surface ${styles.main}`}>
      <CasesIntro />
      <CasesGallery />
    </main>
    <Footer id="contact" />
  </>
);
