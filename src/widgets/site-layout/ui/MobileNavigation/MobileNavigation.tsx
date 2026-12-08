"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { useContactDialog } from "@features/contact-request";
import { Button } from "@shared/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@shared/ui/Sheet";

import { siteNavItems } from "../../model/content";

import styles from "./MobileNavigation.module.scss";

export const MobileNavigation = () => {
  const openContactDialog = useContactDialog();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const contactRequestedRef = useRef(false);

  const handleCloseAutoFocus = (event: Event) => {
    if (contactRequestedRef.current) {
      event.preventDefault();
      contactRequestedRef.current = false;
      openContactDialog(menuButtonRef.current);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          aria-label="Открыть меню"
          className={`flex size-8 shrink-0 items-center justify-center text-cult-ink transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent md:hidden ${styles.trigger}`}
          data-testid="site-mobile-menu-open-button"
          ref={menuButtonRef}
          title="Открыть меню"
          type="button"
        >
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </SheetTrigger>

      <SheetContent
        aria-describedby={undefined}
        onCloseAutoFocus={handleCloseAutoFocus}
      >
        <SheetTitle className="text-2xl font-bold text-cult-ink">
          Меню
        </SheetTitle>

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
            aria-haspopup="dialog"
            className="mt-auto w-full py-3"
            data-testid="site-mobile-menu-cta-button"
            onClick={() => {
              contactRequestedRef.current = true;
            }}
            type="button"
          >
            Обсудить проект
          </Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
};
