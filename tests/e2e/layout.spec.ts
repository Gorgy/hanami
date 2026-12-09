import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import axe from "axe-core";

import { contactDialogName, publicPages } from "./site.data";

const expectNoHorizontalOverflow = async (page: Page) => {
  await expect
    .poll(() =>
      page.evaluate(() => {
        const { documentElement, body } = document;
        return (
          Math.max(documentElement.scrollWidth, body.scrollWidth) -
          documentElement.clientWidth
        );
      }),
    )
    .toBeLessThanOrEqual(1);
};

const expectNoAxeViolations = async (page: Page) => {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const { axe } = window as Window & { axe?: typeof import("axe-core") };
    if (!axe) throw new Error("axe-core не загрузился в браузере");
    const result = await axe.run(
      { exclude: ["nextjs-portal"] },
      {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
        rules: { "color-contrast": { enabled: false } },
      },
    );
    return result.violations.map(({ id, nodes }) => ({
      id,
      targets: nodes.map(({ target }) => target),
    }));
  });

  expect(violations).toEqual([]);
};

for (const width of [320, 390, 768, 1440]) {
  test.describe(`Ширина ${width} px`, () => {
    test.use({ viewport: { width, height: 900 } });

    for (const path of publicPages) {
      test(`QA-10, QA-11 · ${path} помещается по ширине и загружается без ошибок`, async ({
        page,
        baseURL,
      }) => {
        const errors: string[] = [];
        const sameOrigin = (url: string) => new URL(url).origin === baseURL;
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
          if (message.type() === "error") errors.push(message.text());
        });
        page.on("response", (response) => {
          if (sameOrigin(response.url()) && response.status() >= 400) {
            errors.push(`HTTP ${response.status()} ${response.url()}`);
          }
        });
        page.on("requestfailed", (request) => {
          const failure = request.failure()?.errorText;
          if (sameOrigin(request.url()) && failure !== "net::ERR_ABORTED") {
            errors.push(`${failure} ${request.url()}`);
          }
        });

        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page).toHaveTitle(/\S/);
        await expect(page.locator("html")).toHaveAttribute("lang", "ru");
        await expect(page.getByRole("banner")).toBeVisible();
        await expect(
          page.getByRole("main").getByRole("heading", { level: 1 }),
        ).toHaveCount(1);

        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        const images = await page
          .getByRole("main")
          .locator("img:visible")
          .all();
        for (const image of images) {
          await image.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              image.evaluate(
                (element: HTMLImageElement) => element.naturalWidth,
              ),
            )
            .toBeGreaterThan(0);
        }

        const footer = page.getByRole("contentinfo");
        await footer.scrollIntoViewIfNeeded();
        await expect(
          footer.getByRole("link", { name: "Реквизиты" }),
        ).toBeVisible();
        await expectNoHorizontalOverflow(page);

        if (width === 320 || width === 1440) {
          await expectNoAxeViolations(page);
        }
        expect(errors).toEqual([]);
      });
    }
  });
}

for (const viewport of [
  { width: 773, height: 917 },
  { width: 320, height: 568 },
]) {
  test(`QA-10 · форма из услуг на ${viewport.width} × ${viewport.height} px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/services");
    await page
      .getByRole("button", { name: "Комплексное сопровождение бизнеса" })
      .click();
    const cta = page.getByTestId("services-business-support-cta-button");
    await cta.evaluate((element) =>
      element.scrollIntoView({ block: "center", behavior: "instant" }),
    );

    const documentPosition = () =>
      page.evaluate(() => ({
        width: document.body.getBoundingClientRect().width,
        scroll: window.scrollY,
      }));
    const before = await documentPosition();
    expect(before.scroll).toBeGreaterThan(0);
    await cta.click();
    const dialog = page.getByRole("dialog", { name: contactDialogName });
    await expect(dialog).toBeVisible();
    await expect.poll(documentPosition).toEqual(before);

    await expect
      .poll(() =>
        dialog.evaluate((element) => {
          const modalBackground = getComputedStyle(element).backgroundColor;
          const corners = [
            [0, 0],
            [window.innerWidth - 1, 0],
            [0, window.innerHeight - 1],
            [window.innerWidth - 1, window.innerHeight - 1],
          ];
          // В зарезервированной полосе прокрутки виден фон корневого элемента.
          return corners.every(([x, y]) => {
            const corner =
              document.elementFromPoint(x, y) ?? document.documentElement;
            return getComputedStyle(corner).backgroundColor === modalBackground;
          });
        }),
      )
      .toBe(true);

    if (viewport.width === 320) {
      const name = dialog.getByRole("textbox", { name: "ФИО" });
      const phone = dialog.getByRole("textbox", { name: "Телефон" });
      const namePosition = await name.evaluate((element) =>
        element.getBoundingClientRect().toJSON(),
      );
      const phonePosition = await phone.evaluate((element) =>
        element.getBoundingClientRect().toJSON(),
      );
      expect(phonePosition.x).toBe(namePosition.x);
      expect(phonePosition.y).toBeGreaterThanOrEqual(namePosition.bottom);
    }

    const submit = dialog.getByRole("button", { name: "Отправить" });
    await submit.scrollIntoViewIfNeeded();
    await expect(submit).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(cta).toBeFocused();
    await expect.poll(documentPosition).toEqual(before);
  });
}

test("QA-11 · axe в мобильном меню, аккордеоне, тарифах и форме с ошибками", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/services");
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await expect(page.getByRole("dialog", { name: "Меню" })).toBeVisible();
  await test.step("Открытое меню", () => expectNoAxeViolations(page));
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Производство контента" }).click();
  const bullet = page.getByRole("button", { name: "Показать тариф 2" });
  await bullet.click();
  await expect(bullet).toHaveAttribute("aria-current", "true");
  await test.step("Открытая услуга и второй тариф", () =>
    expectNoAxeViolations(page));

  await page.getByTestId("services-content-production-cta-button").click();
  const dialog = page.getByRole("dialog", { name: contactDialogName });
  await dialog.getByRole("button", { name: "Отправить" }).click();
  await expect(dialog.getByRole("textbox", { name: "ФИО" })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await test.step("Ошибки в форме", () => expectNoAxeViolations(page));
});
