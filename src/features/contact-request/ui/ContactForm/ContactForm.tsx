"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Check } from "lucide-react";
import Link from "next/link";

import { siteContactEmail } from "@shared/config/site";
import { Button } from "@shared/ui/button";

import { contactFieldLimits, contactInputs } from "../../model/contactForm";
import { useContactForm } from "../../model/useContactForm";

import styles from "./ContactForm.module.scss";

export const ContactForm = () => {
  const { errors, formRef, handleSubmit, opensEmailDraft, pending, result, successRef } =
    useContactForm();
  const submitLabel = opensEmailDraft ? "Открыть почтовое приложение" : "Отправить";

  if (result.status === "sent") {
    return (
      <div className="mt-8 grid justify-items-center gap-4 text-center">
        <p
          data-testid="contact-request-success-state"
          ref={successRef}
          role="status"
          tabIndex={-1}
        >
          Спасибо! Сообщение отправлено.
        </p>
        <Dialog.Close asChild>
          <Button data-testid="contact-request-done-button" type="button">
            Готово
          </Button>
        </Dialog.Close>
      </div>
    );
  }

  return (
    <form
      className="mx-auto mt-6 max-w-[890px] md:mt-11"
      noValidate
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <fieldset className="grid gap-3 sm:gap-4" disabled={pending}>
        <div className="grid gap-x-[10px] gap-y-3 sm:grid-cols-2 sm:gap-y-4">
          {contactInputs.map((field) => {
            const id = `contact-${field.name}`;
            const error = errors[field.name];

            return (
              <div className="grid content-start gap-1" key={field.name}>
                <label className="sr-only" htmlFor={id}>
                  {field.label}
                </label>
                <input
                  aria-describedby={error ? `${id}-error` : undefined}
                  aria-invalid={Boolean(error)}
                  autoComplete={field.autoComplete}
                  className={styles.control}
                  data-testid={`contact-request-${field.name}-input`}
                  id={id}
                  maxLength={contactFieldLimits[field.name]}
                  name={field.name}
                  placeholder={field.required ? `${field.label}*` : field.label}
                  required={field.required}
                  type={field.type}
                />
                {error && (
                  <p className={styles.error} id={`${id}-error`}>
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className="grid gap-1">
          <label className="sr-only" htmlFor="contact-message">
            Сообщение
          </label>
          <textarea
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            aria-invalid={Boolean(errors.message)}
            className={styles.control}
            data-testid="contact-request-message-textarea"
            id="contact-message"
            maxLength={contactFieldLimits.message}
            name="message"
            placeholder="Сообщение"
            rows={4}
          />
          {errors.message && (
            <p className={styles.error} id="contact-message-error">
              {errors.message}
            </p>
          )}
        </div>
        <div className="mt-1 grid grid-cols-[auto_1fr] items-start gap-x-2 gap-y-1 justify-self-center">
          <span className="relative mt-0.5 inline-grid">
            <input
              aria-describedby={
                errors.consent ? "contact-consent-error" : undefined
              }
              aria-invalid={Boolean(errors.consent)}
              aria-labelledby="contact-consent-label"
              className={`peer ${styles.consentCheckbox}`}
              data-testid="contact-request-consent-checkbox"
              id="contact-consent"
              name="consent"
              required
              type="checkbox"
              value="yes"
            />
            <Check
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden size-[17px] text-cult-accent-strong peer-checked:block"
              strokeWidth={3}
            />
          </span>
          <div className="text-sm leading-5">
            <span id="contact-consent-label">
              <label htmlFor="contact-consent">Я согласен на </label>
              <Link
                className="hover:text-cult-accent-on-dark"
                data-testid="contact-request-consent-link"
                href="/consent"
                target="_blank"
                rel="noopener noreferrer"
              >
                обработку персональных данных
              </Link>
            </span>
            {errors.consent && (
              <p className={styles.error} id="contact-consent-error">
                {errors.consent}
              </p>
            )}
          </div>
        </div>
        <input type="hidden" name="website" value="" />
        {result.status === "unavailable" && (
          <p
            className={`${styles.error} text-center`}
            data-testid="contact-request-send-error-state"
            role="alert"
          >
            Не удалось отправить сообщение. Попробуйте ещё раз или напишите на{" "}
            <a
              data-testid="contact-request-email-link"
              href={`mailto:${siteContactEmail}`}
            >
              {siteContactEmail}
            </a>
            .
          </p>
        )}
        <Button
          className="mt-1 min-w-[164px] justify-self-center px-5 py-[7px] text-sm font-normal normal-case leading-[19px] focus-visible:ring-offset-cult-ink"
          data-testid="contact-request-submit-button"
          type="submit"
        >
          {pending ? "Отправляю…" : submitLabel}
        </Button>
        <p className="sr-only" role="status">
          {pending ? "Отправка сообщения" : ""}
        </p>
      </fieldset>
    </form>
  );
};
