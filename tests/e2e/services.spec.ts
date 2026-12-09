import { expect, test } from "@playwright/test";

import { contactDialogName } from "./site.data";

const serviceTitles = [
  "Комплексное сопровождение бизнеса",
  "Производство контента",
  "Не нашли подходящий формат?",
] as const;

test("QA-05 · каждая услуга раскрывается целой строкой и открывает форму", async ({
  page,
}) => {
  await page.goto("/services");
  const triggers = serviceTitles.map((name) =>
    page.getByRole("button", { name }),
  );
  const dialog = page.getByRole("dialog", { name: contactDialogName });

  for (const [index, title] of serviceTitles.entries()) {
    const trigger = triggers[index];
    await trigger.getByText(title, { exact: true }).click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const panel = page.getByRole("region", { name: title });
    const id = await panel.evaluate((element) => element.id);
    expect(id).toBeTruthy();
    await expect(trigger).toHaveAttribute("aria-controls", id);
    await expect(panel.getByRole("img")).toBeVisible();
    await expect(panel.getByRole("paragraph").first()).toBeVisible();
    await panel.getByRole("button", { name: "Обсудить проект" }).click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    await trigger.locator("svg").click();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    // Повторное нажатие в свободном поле строки меняет состояние панели.
    await trigger.click({ position: { x: 8, y: 8 } });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    for (const other of triggers.filter((item) => item !== trigger)) {
      await expect(other).toHaveAttribute("aria-expanded", "false");
    }
  }
});

test("QA-05, QA-11 · аккордеон с клавиатуры и без анимации", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");
  const first = page.getByRole("button", { name: serviceTitles[0] });
  const second = page.getByRole("button", { name: serviceTitles[1] });

  await first.focus();
  await page.keyboard.press("Tab");
  await expect(second).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(first).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "true");

  const panel = page.getByRole("region", { name: serviceTitles[0] });
  await expect(
    panel.getByRole("button", { name: "Обсудить проект" }),
  ).toBeVisible();
  expect(
    await panel.evaluate(
      (element) => element.getAnimations({ subtree: true }).length,
    ),
  ).toBe(0);
  await page.keyboard.press("ArrowDown");
  await expect(second).toBeFocused();
  await page.keyboard.press("Space");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Space");
  await expect(second).toHaveAttribute("aria-expanded", "false");
});

test("QA-05 · место под изображение услуги зарезервировано до загрузки", async ({
  page,
}) => {
  const requestStarted = Promise.withResolvers<void>();
  const releaseImage = Promise.withResolvers<void>();
  await page.route(
    (url) =>
      url.pathname === "/_next/image" &&
      url.searchParams.get("url") === "/images/services/business-support.png",
    async (route) => {
      requestStarted.resolve();
      await releaseImage.promise;
      await route.continue();
    },
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");

  const title = serviceTitles[0];
  const image = page.getByRole("region", { name: title }).getByRole("img");
  const size = () =>
    image.evaluate((element: HTMLImageElement) => ({
      width: element.clientWidth,
      height: element.clientHeight,
    }));

  let reservedSize;
  try {
    await page.getByRole("button", { name: title }).click();
    await requestStarted.promise;
    await expect(image).toBeVisible();
    reservedSize = await size();
    expect(reservedSize.width).toBeGreaterThan(0);
    expect(reservedSize.height).toBeGreaterThan(0);
    expect(
      await image.evaluate((element: HTMLImageElement) => element.complete),
    ).toBe(false);
  } finally {
    releaseImage.resolve();
  }

  await expect
    .poll(() =>
      image.evaluate((element: HTMLImageElement) => element.naturalWidth),
    )
    .toBeGreaterThan(0);
  expect(await size()).toEqual(reservedSize);
});
