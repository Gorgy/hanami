"use client";

import { createContext, useContext } from "react";

export const ContactDialogContext = createContext<
  ((opener: HTMLElement | null) => void) | null
>(null);

export const useContactDialog = () => {
  const openDialog = useContext(ContactDialogContext);

  if (!openDialog) {
    throw new Error("ContactDialogProvider is missing");
  }

  return openDialog;
};
