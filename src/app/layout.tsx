import type { Metadata } from 'next';
import { Jost } from 'next/font/google';
import type { ReactNode } from 'react';

import './globals.css';

const jost = Jost({
  subsets: ['cyrillic', 'latin'],
  display: 'swap',
  variable: '--font-jost',
});

export const metadata: Metadata = {
  title: 'Ханами | Контент и SMM для бизнеса',
  description:
    'Создаю контент и SMM-сопровождение для бизнеса: стратегия, съемки, Reels, публикации, аналитика и продвижение.',
  openGraph: {
    title: 'Ханами | Контент и SMM для бизнеса',
    description:
      'Контент и SMM-сопровождение для бизнеса: стратегия, съемки, Reels, публикации, аналитика и продвижение.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru" className={jost.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
