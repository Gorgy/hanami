import { Send } from 'lucide-react';

import { navItems } from '../../model/content';

const getFooterNavTestId = (href: string) => `main-footer-nav-${href.replace('#', '')}-link`;

export const Footer = () => (
  <footer className="bg-cult-footer px-6 py-8 md:px-12">
    <div className="mx-auto grid max-w-page gap-8 md:grid-cols-[1fr_2fr_1.4fr] md:items-start">
      <div>
        <p className="text-[41px] font-black italic leading-none text-cult-ink">Ханами</p>
        <p className="mt-8 text-xs uppercase text-cult-muted">© 2026 Белова Е.А.</p>
      </div>

      <div>
        <nav aria-label="Навигация в подвале" className="flex flex-wrap gap-7 text-xs font-medium uppercase text-cult-ink">
          {navItems.map((item) => (
            <a
              className="transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
              data-testid={getFooterNavTestId(item.href)}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-wrap gap-8 text-[10px] uppercase text-cult-muted">
          <span>Политика конфиденциальности</span>
          <span>Реквизиты</span>
        </div>
      </div>

      <div>
        <p className="text-sm uppercase text-cult-slate">связаться со мной</p>
        <a
          className="mt-2 block break-words text-[22px] font-black leading-[23px] text-cult-slate transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
          data-testid="main-footer-email-link"
          href="mailto:raduzhnaya.el@gmail.com"
        >
          raduzhnaya.el@gmail.com
        </a>
        <div className="mt-4 flex items-center gap-4 text-cult-slate">
          <a
            aria-label="Telegram"
            className="transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid="main-footer-telegram-link"
            href="https://t.me/"
          >
            <Send aria-hidden size={22} />
          </a>
          <a
            aria-label="VK"
            className="text-sm font-black uppercase transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid="main-footer-vk-link"
            href="https://vk.com/"
          >
            vk
          </a>
        </div>
      </div>
    </div>
  </footer>
);
