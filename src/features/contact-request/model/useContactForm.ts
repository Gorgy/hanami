"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type FormEvent,
} from "react";

import { siteContactEmail } from "@shared/config/site";

import { formatContactEmail } from "../lib/formatContactEmail";
import {
  contactEmailSubject,
  validateContactForm,
  type TContactResult,
} from "./contactForm";

const loadContactAction =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true"
    ? null
    : () => import("../api/submitContactRequest");

export const useContactForm = () => {
  const [result, setResult] = useState<TContactResult>({ status: "idle" });
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const errors = result.status === "invalid" ? result.errors : {};

  useEffect(() => {
    if (pending) {
      return;
    }

    if (result.status === "invalid") {
      const field = formRef.current?.elements.namedItem(
        Object.keys(result.errors)[0],
      );

      if (field instanceof HTMLElement) {
        field.focus();
      }
    } else if (result.status === "sent") {
      successRef.current?.focus();
    }
  }, [pending, result]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (pending) {
      return;
    }

    const data = new FormData(event.currentTarget);
    const { errors, ...contact } = validateContactForm(data);

    if (Object.keys(errors).length > 0) {
      setResult({ status: "invalid", errors });
      return;
    }

    setResult({ status: "idle" });
    if (!loadContactAction) {
      const subject = encodeURIComponent(contactEmailSubject);
      const body = encodeURIComponent(
        formatContactEmail(contact).replace(/\r?\n/g, "\r\n"),
      );

      window.location.href = `mailto:${siteContactEmail}?subject=${subject}&body=${body}`;
      return;
    }

    startTransition(async () => {
      try {
        const { submitContactRequest } = await loadContactAction();
        setResult(await submitContactRequest(data));
      } catch {
        // Ошибку SMTP фиксирует сервер. Здесь показываем статус и способ связаться напрямую.
        setResult({ status: "unavailable" });
      }
    });
  };

  return {
    errors,
    formRef,
    handleSubmit,
    opensEmailDraft: !loadContactAction,
    pending,
    result,
    successRef,
  };
};
