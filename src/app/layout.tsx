import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { ContactDialogProvider } from '@features/contact-request';

import './globals.css';

export const metadata: Metadata = {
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
    <html lang="ru">
      <body className="font-sans antialiased">
        <ContactDialogProvider>{children}</ContactDialogProvider>
      </body>
    </html>
  );
}
