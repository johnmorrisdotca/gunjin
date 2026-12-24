// Switching English and Japanese moves neither the board nor the settings: at a fixed window, each stays where it
// was, there and back.
import { expect, test } from "@playwright/test";
import { servePages } from "./serve.mjs";

const speak = async (page, lang) => {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`kazoku-language-picker button[data-v="${lang}"]`).click();
  await page.keyboard.press("Escape");
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
};

const places = (page) =>
  page.evaluate(async () => {
    await globalThis.document.fonts.ready;
    await new Promise((done) => globalThis.requestAnimationFrame(() => globalThis.requestAnimationFrame(done)));
    return [".panel", "#mode", "#size", "#material", "#piece-style", "#new"].map((selector) =>
      Math.round(globalThis.document.querySelector(selector).getBoundingClientRect().top + globalThis.scrollY),
    );
  });

for (const width of [390, 828, 1280])
  test(`at ${width} pixels the language moves neither the board nor the settings`, async ({ page, baseURL }) => {
    await servePages(page, baseURL);
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${baseURL}?lang=en`);
    await expect(page.locator("#player .gj-cell")).toHaveCount(81);
    const english = await places(page);
    await speak(page, "ja");
    expect(await places(page)).toEqual(english);
    await speak(page, "en");
    expect(await places(page)).toEqual(english);
  });
