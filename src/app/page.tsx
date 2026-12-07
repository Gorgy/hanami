import type { Metadata } from 'next';

import { MainPage } from '@widgets/main-page';

export const metadata: Metadata = {
  title: 'Ханами | Контент и SMM для бизнеса',
};

export default function Page() {
  return <MainPage />;
}
