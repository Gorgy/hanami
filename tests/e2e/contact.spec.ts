import { expect, test } from "@playwright/test";

import { siteContactEmail } from "../../src/shared/config/site";
import { contactDialogName, mobileViewport, publicPages } from "./site.data";

for (const path of publicPages) {
  test(`QA-03 · общая форма из шапки и мобильного меню на ${path}`, async ({
    page,
  }) => {
    await page.goto(path);
    const dialog = page.getByRole("dialog", { name: contactDialogName });
    const headerCta = page
      .getByRole("banner")
      .getByRole("button", { name: "Обсудить проект" });
    await headerCta.click();
    await expect(dialog).toBeVisible();
    await dialog
      .getByRole("button", { name: "Закрыть форму обратной связи" })
      .click();
    await expect(dialog).toBeHidden();
    await expect(headerCta).toBeFocused();

    await page.setViewportSize(mobileViewport);
    const opener = page.getByRole("button", { name: "Открыть меню" });
    const menu = page.getByRole("dialog", { name: "Меню" });
    await opener.click();
    await menu.getByRole("button", { name: "Обсудить проект" }).click();
    await expect(menu).toBeHidden();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });
}

test("QA-03 · CTA главной, документы формы и контакты в подвале", async ({
  page,
}) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: contactDialogName });

  await page.getByTestId("main-hero-cta-button").click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByTestId("main-bottom-cta-button").click();
  const name = dialog.getByRole("textbox", { name: "ФИО" });
  await name.fill("Анна Примерова");
  const [consentPage] = await Promise.all([
    page.waitForEvent("popup"),
    dialog.getByRole("link", { name: "обработку персональных данных" }).click(),
  ]);
  await expect(consentPage).toHaveURL("/consent");
  await expect(
    consentPage.getByRole("heading", { name: /Согласие на обработку/ }),
  ).toBeVisible();
  await consentPage.close();
  await expect(name).toHaveValue("Анна Примерова");

  await page.keyboard.press("Escape");
  const footer = page.getByRole("contentinfo");
  await expect(
    footer.getByRole("link", { name: siteContactEmail }),
  ).toHaveAttribute("href", `mailto:${siteContactEmail}`);
  await expect(footer.getByRole("link", { name: "Telegram" })).toHaveAttribute(
    "href",
    "https://t.me/",
  );
  await expect(footer.getByRole("link", { name: "VK" })).toHaveAttribute(
    "href",
    "https://vk.com/",
  );
});

test("QA-03, QA-11 · невалидная форма указывает первую ошибку без запроса", async ({
  page,
}) => {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") posts.push(request.url());
  });

  await page.goto("/services");
  await page.getByTestId("site-header-cta-button").click();
  const dialog = page.getByRole("dialog", { name: contactDialogName });
  const name = dialog.getByRole("textbox", { name: "ФИО" });
  const email = dialog.getByRole("textbox", { name: "E-mail" });
  const phone = dialog.getByRole("textbox", { name: "Телефон" });
  const consent = dialog.getByRole("checkbox");
  const submit = dialog.getByRole("button", { name: "Отправить" });

  await submit.click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription(/Укажите ФИО/);

  await name.fill("Анна Примерова");
  await email.fill("invalid-email");
  await submit.click();
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(/Укажите действующий email/);

  await email.fill("anna@example.test");
  await phone.fill("+7 123");
  await submit.click();
  await expect(phone).toBeFocused();
  await expect(phone).toHaveAccessibleDescription(/от 7 до 15 цифр/);

  await phone.clear();
  await submit.click();
  await expect(consent).toBeFocused();
  await expect(consent).toHaveAccessibleDescription(/Подтвердите согласие/);
  expect(posts).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(page.getByTestId("site-header-cta-button")).toBeFocused();
});

test("QA-03 · форма показывает отправку и сохраняет данные при недоступном SMTP", async ({
  page,
}) => {
  await page.setViewportSize(mobileViewport);
  await page.goto("/services");
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page
    .getByRole("dialog", { name: "Меню" })
    .getByRole("button", { name: "Обсудить проект" })
    .click();

  const dialog = page.getByRole("dialog", { name: contactDialogName });
  const details = [
    { label: "ФИО", value: "Анна Примерова" },
    { label: "Телефон", value: "+7 (900) 123-45-67" },
    { label: "Город", value: "Нижний Новгород" },
    { label: "E-mail", value: "anna@example.test" },
    { label: "Сообщение", value: "Хочу обсудить продвижение." },
  ];

  for (const { label, value } of details) {
    await dialog.getByRole("textbox", { name: label }).fill(value);
  }

  const releaseSubmission = Promise.withResolvers<void>();
  await page.route("**/services", async (route) => {
    if (route.request().method() === "POST") await releaseSubmission.promise;
    await route.continue();
  });

  await dialog.getByRole("checkbox").check();
  try {
    await dialog.getByRole("button", { name: "Отправить" }).click();
    await expect(
      dialog.getByRole("button", { name: "Отправляю…" }),
    ).toBeDisabled();
    await expect(dialog.getByRole("status")).toHaveText("Отправка сообщения");
  } finally {
    releaseSubmission.resolve();
  }

  await expect(dialog.getByRole("alert")).toContainText(
    "Не удалось отправить сообщение",
  );
  await expect(
    dialog.getByRole("link", { name: siteContactEmail }),
  ).toHaveAttribute("href", `mailto:${siteContactEmail}`);
  for (const { label, value } of details) {
    await expect(dialog.getByRole("textbox", { name: label })).toHaveValue(
      value,
    );
  }
  await expect(dialog.getByRole("checkbox")).toBeChecked();
  await expect(dialog.getByRole("button", { name: "Отправить" })).toBeEnabled();
});

test("QA-11 · порядок Tab в форме и удержание фокуса", async ({ page }) => {
  await page.goto("/");
  const opener = page.getByTestId("site-header-cta-button");
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: contactDialogName });
  await expect(
    dialog.getByRole("heading", { name: contactDialogName }),
  ).toBeFocused();

  const controls = [
    dialog.getByRole("textbox", { name: "ФИО" }),
    dialog.getByRole("textbox", { name: "Телефон" }),
    dialog.getByRole("textbox", { name: "Город" }),
    dialog.getByRole("textbox", { name: "E-mail" }),
    dialog.getByRole("textbox", { name: "Сообщение" }),
    dialog.getByRole("checkbox"),
    dialog.getByRole("link", { name: "обработку персональных данных" }),
    dialog.getByRole("button", { name: "Отправить" }),
    dialog.getByRole("button", { name: "Закрыть форму обратной связи" }),
  ];
  for (const control of controls) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
  }
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("textbox", { name: "ФИО" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    dialog.getByRole("button", { name: "Закрыть форму обратной связи" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});
