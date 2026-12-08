"use server";

import { createTransport } from "nodemailer";

import { siteContactEmail } from "@shared/config/site";

import { validateContactForm, type TContactResult } from "../model/contactForm";

export const submitContactRequest = async (
  data: FormData,
): Promise<TContactResult> => {
  const { name, phone, city, email, message, errors } =
    validateContactForm(data);

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors };
  }
  if (data.get("website")) {
    return { status: "sent" };
  }

  const smtpUrl = process.env.CONTACT_SMTP_URL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!smtpUrl || !from || !URL.canParse(smtpUrl)) {
    return { status: "unavailable" };
  }

  const { protocol, hostname, port, username, password } = new URL(smtpUrl);

  if (!hostname || (protocol !== "smtp:" && protocol !== "smtps:")) {
    return { status: "unavailable" };
  }

  try {
    const secure = protocol === "smtps:";
    const transport = createTransport({
      host: hostname,
      port: port ? Number(port) : secure ? 465 : 587,
      secure,
      requireTLS: !secure,
      auth: username
        ? {
            user: decodeURIComponent(username),
            pass: decodeURIComponent(password),
          }
        : undefined,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000,
    });

    await transport.sendMail({
      from,
      to: siteContactEmail,
      replyTo: { address: email, name: "" },
      subject: "Новая заявка с сайта «Ханами»",
      text: [
        `ФИО: ${name}`,
        `E-mail: ${email}`,
        phone && `Телефон: ${phone}`,
        city && `Город: ${city}`,
        message && `\n${message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch {
    throw new Error("Не удалось отправить заявку через SMTP");
  }

  return { status: "sent" };
};
