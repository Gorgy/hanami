import Link from 'next/link';

import { Button } from '@shared/ui/button';

import { navItems } from '../../model/content';

const getNavTestId = (href: string) => `main-header-nav-${href.replace('#', '')}-link`;

export const Header = () => (
  <header className="sticky top-0 z-30 bg-white">
    <div className="relative mx-auto flex h-10 max-w-pageWide items-center px-4 md:px-0">
      <Link
        className="shrink-0 text-xl font-bold leading-none text-cult-ink md:absolute md:left-[3.75%] md:top-0.5 md:text-2xl"
        data-testid="main-header-logo-link"
        href="/"
      >
        Ханами
      </Link>

      <nav
        aria-label="Основная навигация"
        className="hidden items-center gap-9 text-xs font-medium uppercase leading-none text-cult-ink md:absolute md:left-[19.375%] md:top-[11px] md:flex"
      >
        {navItems.map((item) => (
          <a
            className="transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid={getNavTestId(item.href)}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </a>
        ))}
        <a
          className="transition hover:text-cult-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
          data-testid="main-header-nav-contact-link"
          href="#contact"
        >
          контакты
        </a>
      </nav>

      <Button
        asChild
        className="ml-auto h-[26px] w-[126px] shrink-0 px-0 text-xs normal-case md:absolute md:right-[3.515625%] md:top-[7px]"
        data-testid="main-header-cta-button"
        size="sm"
      >
        <a href="#contact">Обсудить проект</a>
      </Button>
    </div>
  </header>
);
