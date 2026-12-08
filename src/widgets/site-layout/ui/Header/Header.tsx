import Link from "next/link";

import { Button } from "@shared/ui/button";

import { siteNavItems } from "../../model/content";
import { MobileNavigation } from "../MobileNavigation/MobileNavigation";

export const Header = () => (
  <header className="sticky top-0 z-30 w-full bg-white [&_a]:no-underline">
    <div className="relative mx-auto flex h-10 w-full items-center px-4 md:px-0">
      <Link
        className="shrink-0 text-xl font-bold leading-none text-cult-ink transition-colors hover:text-cult-accent-strong md:absolute md:left-[3.75%] md:top-0.5 md:text-2xl"
        data-testid="site-header-logo-link"
        href="/"
      >
        Ханами
      </Link>

      <nav
        aria-label="Основная навигация"
        className="hidden items-center gap-9 text-[13px] font-bold uppercase leading-none text-cult-ink md:absolute md:left-[19.375%] md:top-[11px] md:flex"
      >
        {siteNavItems.map((item) => (
          <Link
            className="transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
            data-testid={`site-header-nav-${item.testIdPart}-link`}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Button
        asChild
        className="ml-auto shrink-0 md:absolute md:right-[2.5%] md:top-[7px] md:px-7"
        data-testid="site-header-cta-button"
        size="sm"
      >
        <a href="#contact">Обсудить проект</a>
      </Button>

      <div className="ml-2 flex md:hidden">
        <MobileNavigation />
      </div>
    </div>
  </header>
);
