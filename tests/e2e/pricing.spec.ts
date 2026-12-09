import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

import { contactDialogName, mobileViewport } from "./site.data";

const tariffs = [
  { title: "Пакет Старт", price: /74\s000 ₽/, item: "до 8 Reels" },
  { title: "Пакет Про", price: /112\s000 ₽/, item: "до 12 Reels" },
  {
    title: "Пакет Старт расширенный",
    price: /104\s000 ₽/,
    item: "Добавление фото клиники и оборудования.",
  },
] as const;

const tariffCard = (page: Page, title: string) =>
  page.getByRole("article").filter({
    has: page.getByRole("heading", { name: title, exact: true }),
  });

const swipeLeft = async (page: Page, target: Locator) => {
  await target.evaluate((element) =>
    element.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  const y = await target.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return Math.round(rect.top + rect.height / 2);
  });
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 320, y }],
    });
    for (const x of [300, 260, 210, 160, 110, 70]) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x, y }],
      });
    }
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  } finally {
    await session.detach();
  }
};

for (const path of ["/", "/services"]) {
  test(`QA-03, QA-04 · на ${path} доступны состав, цена и CTA всех тарифов`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { name: "Пакеты услуг" }),
    ).toBeVisible();

    for (const { title, price, item } of tariffs) {
      const card = tariffCard(page, title);
      await expect(card.getByText(price)).toBeVisible();
      await expect(card.getByText(item, { exact: true })).toBeVisible();
      const cta = card.getByRole("button", { name: "Обсудить проект" });
      await cta.click();
      await expect(
        page.getByRole("dialog", { name: contactDialogName }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(cta).toBeFocused();
    }
  });
}

test.describe("Тарифы на мобильном", () => {
  test.use({ viewport: mobileViewport, hasTouch: true });

  for (const path of ["/", "/services"]) {
    test(`QA-04 · на ${path} тарифы переключаются свайпом, кнопкой и клавиатурой`, async ({
      page,
    }) => {
      await page.goto(path);
      const region = page.getByRole("region", { name: "Тарифы" });
      const bullet = (index: number) =>
        region.getByRole("button", { name: `Показать тариф ${index + 1}` });
      const expectActive = async (index: number) => {
        await expect(bullet(index)).toHaveAttribute("aria-current", "true");
        await expect(region.locator('[aria-current="true"]')).toHaveCount(1);

        const card = tariffCard(page, tariffs[index].title);
        await expect(card.getByText(tariffs[index].price)).toBeVisible();
        await expect(region.locator("[inert] article")).toHaveCount(2);
        await expect
          .poll(() =>
            card.evaluate((element) => element.closest("[inert]") === null),
          )
          .toBe(true);
        await expect(
          card.getByRole("button", { name: "Обсудить проект" }),
        ).toBeEnabled();

        const heading = card.getByRole("heading", { level: 3 });
        await expect
          .poll(() =>
            heading.evaluate((element) => {
              const rect = element.getBoundingClientRect();
              return (
                rect.left >= 0 &&
                rect.right <= document.documentElement.clientWidth
              );
            }),
          )
          .toBe(true);
      };

      await expectActive(0);
      await swipeLeft(
        page,
        tariffCard(page, tariffs[0].title).getByRole("heading", { level: 3 }),
      );
      await expectActive(1);
      await swipeLeft(
        page,
        tariffCard(page, tariffs[1].title).getByRole("heading", { level: 3 }),
      );
      await expectActive(2);

      await bullet(0).tap();
      await expectActive(0);
      await bullet(0).focus();
      await page.keyboard.press("Tab");
      await expect(bullet(1)).toBeFocused();
      await page.keyboard.press("Enter");
      await expectActive(1);
      await page.keyboard.press("Tab");
      await expect(bullet(2)).toBeFocused();
      await page.keyboard.press("Space");
      await expectActive(2);

      const cta = tariffCard(page, tariffs[2].title).getByRole("button", {
        name: "Обсудить проект",
      });
      await cta.tap();
      await expect(
        page.getByRole("dialog", { name: contactDialogName }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(cta).toBeFocused();
      await expectActive(2);
    });
  }
});
