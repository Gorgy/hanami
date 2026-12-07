'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import * as React from 'react';

import { cn } from '@shared/lib/cn';

import styles from './Sheet.module.scss';

export const Sheet = DialogPrimitive.Root;
export const SheetClose = DialogPrimitive.Close;
export const SheetTrigger = DialogPrimitive.Trigger;

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ children, className, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay
      className={cn('fixed inset-0 z-40 bg-cult-ink/45', styles.overlay)}
    />
    <DialogPrimitive.Content
      className={cn(
        'fixed inset-y-0 right-0 z-50 flex w-[min(86vw,360px)] flex-col bg-white px-6 pb-8 pt-16 shadow-xl focus:outline-none',
        styles.content,
        className,
      )}
      ref={ref}
      {...props}
    >
      {children}
      <DialogPrimitive.Close
        aria-label="Закрыть меню"
        className="absolute right-4 top-3 flex size-9 items-center justify-center text-cult-ink transition hover:text-cult-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cult-accent"
        data-testid="site-mobile-menu-close-button"
        title="Закрыть меню"
      >
        <X aria-hidden="true" className="size-6" />
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
SheetContent.displayName = DialogPrimitive.Content.displayName;

export const SheetTitle = DialogPrimitive.Title;
