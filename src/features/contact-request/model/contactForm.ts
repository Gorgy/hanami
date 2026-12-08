export const contactFieldLimits = {
  name: 80,
  phone: 32,
  city: 80,
  email: 254,
  message: 3000,
};

export const contactInputs = [
  {
    name: "name",
    label: "ФИО",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "phone",
    label: "Телефон",
    type: "tel",
    autoComplete: "tel",
    required: false,
  },
  {
    name: "city",
    label: "Город",
    type: "text",
    autoComplete: "address-level2",
    required: false,
  },
  {
    name: "email",
    label: "E-mail",
    type: "email",
    autoComplete: "email",
    required: true,
  },
] as const;

export type TContactDetails = Record<keyof typeof contactFieldLimits, string>;

export type TContactErrors = Partial<Record<keyof TContactDetails | "consent", string>>;

export type TContactResult =
  | { status: "idle" | "sent" | "unavailable" }
  | { status: "invalid"; errors: TContactErrors };

export const contactEmailSubject = "Новая заявка с сайта «Ханами»";

const emailPattern =
  /^[a-z0-9.!#$%&'*+/=?^_{}|~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

const readText = (data: FormData, name: string) => {
  const value = data.get(name);

  return typeof value === "string" ? value.trim() : "";
};

export const validateContactForm = (data: FormData) => {
  const name = readText(data, "name");
  const phone = readText(data, "phone");
  const city = readText(data, "city");
  const email = readText(data, "email");
  const message = readText(data, "message");
  const errors: TContactErrors = {};

  if (!name || name.length > contactFieldLimits.name) {
    errors.name = `Укажите ФИО до ${contactFieldLimits.name} символов.`;
  }
  if (phone) {
    const digits = phone.replace(/\D/g, "").length;

    if (
      !/^\+?[\d ().-]+$/.test(phone) ||
      phone.length > contactFieldLimits.phone ||
      digits < 7 ||
      digits > 15
    ) {
      errors.phone =
        "Проверьте номер телефона. В нём должно быть от 7 до 15 цифр.";
    }
  }
  if (city.length > contactFieldLimits.city) {
    errors.city = `Укажите город до ${contactFieldLimits.city} символов.`;
  }
  if (!emailPattern.test(email) || email.length > contactFieldLimits.email) {
    errors.email = "Укажите действующий email для ответа.";
  }
  if (message.length > contactFieldLimits.message) {
    errors.message = `Введите сообщение до ${contactFieldLimits.message} символов.`;
  }
  if (data.get("consent") !== "yes") {
    errors.consent = "Подтвердите согласие на обработку данных.";
  }

  return { name, phone, city, email, message, errors };
};
