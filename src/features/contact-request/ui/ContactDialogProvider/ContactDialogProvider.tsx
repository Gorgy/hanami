"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import { ContactDialogContext } from "../../model/contactDialog";
import { ContactForm } from "../ContactForm/ContactForm";

import styles from "./ContactDialogProvider.module.scss";

export const ContactDialogProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const openDialog = (opener: HTMLElement | null) => {
    openerRef.current = opener;
    setOpen(true);
  };

  return (
    <ContactDialogContext.Provider value={openDialog}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.overlay} />
          <Dialog.Content
            className={styles.content}
            data-testid="contact-request-modal"
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              titleRef.current?.focus({ preventScroll: true });
            }}
            onCloseAutoFocus={(event) => {
              if (openerRef.current?.isConnected) {
                event.preventDefault();
                openerRef.current.focus({ preventScroll: true });
              }
            }}
          >
            <Dialog.Title
              className="text-center font-nauryz text-[clamp(1.125rem,5.4vw,1.625rem)] uppercase leading-tight text-cult-accent-on-dark focus:outline-none sm:text-[clamp(1.625rem,3.6vw,2.28125rem)] sm:leading-none lg:text-cult-accent"
              ref={titleRef}
              tabIndex={-1}
            >
              Готовы быть замеченными?
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-center text-[clamp(1.375rem,3.1vw,2.5rem)] font-medium italic leading-tight">
              Свяжитесь со мной!
            </Dialog.Description>
            <ContactForm />
            <Dialog.Close
              aria-label="Закрыть форму обратной связи"
              className="absolute right-2 top-2 grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cult-accent md:right-4 md:top-4"
              data-testid="contact-request-close-button"
              type="button"
            >
              <X aria-hidden="true" size={22} />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ContactDialogContext.Provider>
  );
};
