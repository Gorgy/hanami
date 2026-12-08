"use client";

import { Button, type TButtonProps } from "@shared/ui/button";
import { cn } from "@shared/lib/cn";

import { useContactDialog } from "../../model/contactDialog";

import styles from "./ContactTrigger.module.scss";

export const ContactTrigger = ({
  children = "Обсудить проект",
  className,
  ...props
}: Pick<TButtonProps, "children" | "className" | "size" | "variant"> & {
  "data-testid": string;
}) => {
  const openDialog = useContactDialog();

  return (
    <Button
      {...props}
      aria-haspopup="dialog"
      className={cn(styles.trigger, className)}
      onClick={(event) => openDialog(event.currentTarget)}
      type="button"
    >
      {children}
    </Button>
  );
};
