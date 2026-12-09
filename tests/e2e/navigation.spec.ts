import { expect, test } from "@playwright/test";

import { siteContactEmail } from "../../src/shared/config/site";
import { cases, mobileViewport, navigation } from "./site.data";

for (const name of ["Основная навигация", "Навигация в подвале"]) {
  test(`QA-01 · ${name} открывает страницы, логотип возвращает на главную`, async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name });

    for (const { path, label, heading } of navigation) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(
        page.getByRole("heading", { name: heading, level: 1 }),
      ).toBeVisible();
    }

    await page.getByTestId("site-header-logo-link").click();
    await expect(page).toHaveURL("/");
  });
}

test.describe("Мобильная навигация", () => {
  test.use({ viewport: mobileViewport, hasTouch: true });

  test("QA-02 · меню закрывается после перехода и по кнопке закрытия", async ({
    page,
  }) => {
    await page.goto("/");
    const opener = page.getByRole("button", { name: "Открыть меню" });
    const menu = page.getByRole("dialog", { name: "Меню" });

    for (const { path, label, heading } of navigation) {
      await opener.tap();
      await menu.getByRole("link", { name: label, exact: true }).tap();
      await expect(page).toHaveURL(path);
      await expect(menu).toBeHidden();
      await expect(
        page.getByRole("heading", { name: heading, level: 1 }),
      ).toBeVisible();
    }

    await opener.tap();
    await menu.getByRole("button", { name: "Закрыть меню" }).tap();
    await expect(menu).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("QA-02 · Tab обходит меню, Escape возвращает фокус", async ({
    page,
  }) => {
    await page.goto("/");
    const opener = page.getByRole("button", { name: "Открыть меню" });
    const menu = page.getByRole("dialog", { name: "Меню" });

    await opener.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible();
    const cta = menu.getByRole("button", { name: "Обсудить проект" });
    const close = menu.getByRole("button", { name: "Закрыть меню" });
    await expect(cta).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await page.keyboard.press("Tab");

    for (const { label } of navigation) {
      const link = menu.getByRole("link", { name: label, exact: true });
      await expect(link).toBeFocused();
      await expect(link).not.toHaveCSS("box-shadow", "none");
      await page.keyboard.press("Tab");
    }
    await expect(cta).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(
      menu.getByRole("link", { name: "услуги", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(close).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(opener).toBeFocused();
  });
});

for (const { slug, brand, title, work, result, resultImage } of cases) {
  test(`QA-06 · кейс «${brand}» открывается из каталога`, async ({ page }) => {
    await page.goto("/cases");
    await page.getByRole("link", { name: `Открыть кейс ${brand}` }).click();
    await expect(page).toHaveURL(`/cases/${slug}`);

    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
    await expect(
      main.getByRole("heading", { level: 2, name: work }),
    ).toBeVisible();
    await expect(
      main.getByRole("heading", { level: 2, name: result }),
    ).toBeVisible();
    await expect(
      main.getByRole("img", { name: `${brand} — логотип` }),
    ).toBeVisible();
    await expect(main.getByRole("img", { name: resultImage })).toBeVisible();

    await page
      .getByRole("navigation", { name: "Основная навигация" })
      .getByRole("link", { name: "кейсы" })
      .click();
    await expect(page).toHaveURL("/cases");
  });
}

for (const width of [390, 1440]) {
  test(`QA-07 · биография, портреты и контактный блок на ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: "Мой подход" }),
    ).toBeVisible();
    await expect(
      main.getByText("За каждым проектом я вижу потенциал для развития."),
    ).toBeVisible();
    await expect(
      main.getByRole("img", { name: "Портрет Елены Беловой" }),
    ).toBeVisible();
    await expect(
      main.getByRole("img", { name: "Елена Белова работает за ноутбуком" }),
    ).toBeVisible();
    const cta = main.getByRole("button", { name: "Обсудить проект" });
    await cta.click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
}

test("QA-08 · реквизиты, согласие, политика и адрес для связи", async ({
  page,
}) => {
  await page.setViewportSize(mobileViewport);
  await page.goto("/");
  const documents = page.getByRole("navigation", {
    name: "Документы в подвале",
  });
  const main = page.getByRole("main");
  const emailLink = main.getByRole("link", { name: siteContactEmail }).first();
  const mailto = `mailto:${siteContactEmail}`;

  await documents.getByRole("link", { name: "Реквизиты" }).click();
  await expect(page).toHaveURL("/details");
  await expect(
    main.getByRole("heading", { level: 1, name: "Реквизиты" }),
  ).toBeVisible();
  await expect(main.getByTestId("requisites-page-row-label")).toHaveCount(6);
  await expect(main.getByTestId("requisites-page-row-value")).toHaveCount(6);
  await expect(emailLink).toHaveAttribute("href", mailto);

  await page.goto("/rekviziti");
  await expect(page).toHaveURL("/details");

  await documents
    .getByRole("link", { name: "Политика конфиденциальности" })
    .click();
  await expect(page).toHaveURL("/privacy");
  await expect(main.getByRole("heading", { level: 2 })).toHaveCount(12);
  await expect(emailLink).toHaveAttribute("href", mailto);

  await documents
    .getByRole("link", { name: "Согласие на обработку персональных данных" })
    .click();
  await expect(page).toHaveURL("/consent");
  await expect(
    main.getByRole("heading", { level: 1, name: /Согласие на обработку/ }),
  ).toBeVisible();
  await expect(main.locator("ol > li")).toHaveCount(9);
  await expect(emailLink).toHaveAttribute("href", mailto);
  await main.getByTestId("consent-document-privacy-link").click();
  await expect(page).toHaveURL("/privacy");
});

for (const path of ["/nonexistent-qa-page", "/cases/nonexistent-qa-case"]) {
  test(`QA-09 · ${path} возвращает HTTP 404`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Страница не найдена | Ханами");
    await expect(
      page.getByRole("heading", { name: "Страница не найдена" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "На главную" }).click();
    await expect(page).toHaveURL("/");
  });
}
