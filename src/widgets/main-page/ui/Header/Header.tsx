import Link from 'next/link';

import { Button } from '@shared/ui/button';

import { navItems } from '../../model/content';

const getNavTestId = (href: string) => `main-header-nav-${href.replace('#', '')}-link`;

export const Header = () => (
  <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-12 max-w-page items-center justify-between gap-4 px-4 md:h-14 md:px-12">
      <Link
        className="shrink-0 text-xl font-bold italic leading-none text-cult-ink md:text-2xl"
        data-testid="main-header-logo-link"
        href="/"
      >
        Ханами
      </Link>

      <nav
        aria-label="Основная навигация"
        className="hidden items-center gap-9 text-xs font-medium uppercase text-cult-ink md:flex"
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
      </nav>

      <Button asChild className="h-8 shrink-0 px-5 normal-case" data-testid="main-header-cta-button" size="sm">
        <a href="#contact">Обсудить проект</a>
      </Button>
    </div>
  </header>
);
