import type { Metadata } from 'next';

import { CasesPage } from '@widgets/cases-page';

export const metadata: Metadata = {
  title: 'Кейсы | Ханами',
  description:
    'Проекты Ханами для fashion, медицины и розничной торговли: коммуникация брендов в социальных сетях, на сайтах и в офлайн-пространстве.',
  openGraph: {
    title: 'Кейсы | Ханами',
    description:
      'Проекты Ханами для fashion, медицины и розничной торговли.',
    type: 'website',
  },
};

export default function CasesRoute() {
  return <CasesPage />;
}
