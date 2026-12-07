import { Send } from "lucide-react";
import Link from "next/link";

import { siteContactEmail } from "@shared/config/site";

import { siteNavItems } from "../../model/content";

type TProps = {
  id?: string;
};

const VkIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="24"
    viewBox="0 0 24 24"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.17 17.7c-6.15 0-9.66-4.22-9.8-11.25h3.08c.1 5.16 2.38 7.35 4.18 7.8v-7.8h2.9v4.45c1.78-.2 3.65-2.22 4.28-4.45h2.9c-.48 2.75-2.5 4.77-3.93 5.6 1.43.68 3.72 2.44 4.6 5.65h-3.2c-.69-2.14-2.4-3.8-4.65-4.04v4.04h-.36Z"
      fill="currentColor"
    />
  </svg>
);

export const Footer = ({ id }: TProps) => (
  <footer
    className="w-full bg-cult-footer px-6 py-8 xl:h-[174px] xl:px-0 xl:py-0"
    id={id}
  >
    <div className="relative mx-auto w-full md:grid md:grid-cols-[220px_minmax(0,1fr)_minmax(260px,340px)] md:gap-8 xl:block xl:h-full">
      <div className="xl:absolute xl:left-[3.75%] xl:top-[15px]">
        <p className="text-[41px] font-bold italic leading-none text-cult-ink">
          Ханами
        </p>
        <div className="mt-8 max-w-[190px] space-y-[3px] text-xs uppercase leading-tight text-cult-muted xl:mt-5">
          <p>© 2026 Белова Е. А.</p>
          <p>Плательщик налога на профессиональный доход</p>
          <p>ИНН 524001636547</p>
        </div>
      </div>

      <div className="mt-8 md:mt-[22px] xl:absolute xl:left-[19.375%] xl:top-[46px] xl:mt-0">
        <nav
          aria-label="Навигация в подвале"
          className="flex flex-wrap gap-7 text-sm font-bold uppercase leading-none text-cult-ink"
        >
          {siteNavItems.map((item) => (
            <Link
              className="transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
              data-testid={`site-footer-nav-${item.testIdPart}-link`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold uppercase leading-5 text-cult-ink xl:mt-[14px] xl:max-w-[42vw]">
          <Link
            className="transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid="site-footer-privacy-link"
            href="/privacy"
          >
            Политика конфиденциальности
          </Link>
          <Link
            className="transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid="site-footer-requisites-link"
            href="/details"
          >
            Реквизиты
          </Link>
          <span>Согласие на обработку персональных данных</span>
        </div>
      </div>

      <div className="mt-8 md:mt-[22px] xl:absolute xl:right-[3.75%] xl:top-8 xl:mt-0">
        <p className="text-sm uppercase leading-[18px] text-cult-slate">
          связаться со мной
        </p>
        <a
          className="mt-2 block break-words text-[22px] font-black leading-[23px] text-cult-slate transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
          data-testid="site-footer-email-link"
          href={`mailto:${siteContactEmail}`}
        >
          {siteContactEmail}
        </a>
        <div className="mt-4 flex items-center gap-4 text-cult-slate xl:mt-[13px]">
          <a
            aria-label="Telegram"
            className="transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid="site-footer-telegram-link"
            href="https://t.me/"
          >
            <Send aria-hidden size={22} />
          </a>
          <a
            aria-label="VK"
            className="transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid="site-footer-vk-link"
            href="https://vk.com/"
          >
            <VkIcon />
          </a>
        </div>
      </div>
    </div>
  </footer>
);
