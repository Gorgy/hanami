'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@shared/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@shared/ui/Sheet';

import { siteNavItems } from '../../model/content';

import styles from './MobileNavigation.module.scss';

export const MobileNavigation = () => (
  <Sheet>
    <SheetTrigger asChild>
      <button
        aria-label="Открыть меню"
        className={`flex size-8 shrink-0 items-center justify-center text-cult-ink transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent md:hidden ${styles.trigger}`}
        data-testid="site-mobile-menu-open-button"
        title="Открыть меню"
        type="button"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>
    </SheetTrigger>

    <SheetContent aria-describedby={undefined}>
      <SheetTitle className="text-2xl font-bold text-cult-ink">Меню</SheetTitle>

      <nav
        aria-label="Мобильная навигация"
        className="mt-10 flex flex-col border-t border-cult-ink text-xl font-medium uppercase text-cult-ink"
      >
        {siteNavItems.map((item) => (
          <SheetClose asChild key={item.href}>
            <Link
              className="border-b border-cult-ink py-5 no-underline transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cult-accent"
              data-testid={`site-mobile-nav-${item.testIdPart}-link`}
              href={item.href}
            >
              {item.label}
            </Link>
          </SheetClose>
        ))}
      </nav>

      <SheetClose asChild>
        <Button
          asChild
          className="mt-auto w-full py-3"
          data-testid="site-mobile-menu-cta-button"
        >
          <a href="#contact">Обсудить проект</a>
        </Button>
      </SheetClose>
    </SheetContent>
  </Sheet>
);
