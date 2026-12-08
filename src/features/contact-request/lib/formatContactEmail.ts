import type { TContactDetails } from "../model/contactForm";

export const formatContactEmail = ({
  name,
  phone,
  city,
  email,
  message,
}: TContactDetails) =>
  [
    `ФИО: ${name}`,
    `E-mail: ${email}`,
    phone && `Телефон: ${phone}`,
    city && `Город: ${city}`,
    message && `\n${message}`,
  ]
    .filter(Boolean)
    .join("\n");
