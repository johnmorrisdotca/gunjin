// The page header and credits, the embed page and "Put it in your page", as a person meets them.
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { servePages } from "./serve.mjs";

async function open(page, baseURL, address) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await servePages(page, baseURL);
  await page.goto(`${baseURL}${address}`);
  return errors;
}

test("the page says what it is, has a way home and credits its sources", async ({ page, baseURL }) => {
  const errors = await open(page, baseURL, "?lang=en");
  await expect(page.locator("kazoku-page-header")).toContainText("Hidden-rank strategy games");
  await expect(page.locator("kazoku-page-credits")).toContainText("Gunjin draws the boards and pieces");
  expect(errors).toEqual([]);
});

for (const [lang, pitch, rules, all] of [
  ["en", "Five hidden-rank strategy games for two people sharing one device.", "Rules", "Read the full rules"],
  ["ja", "一台の端末を二人で使う、階級を隠す五つの対戦ゲームです。", "ルール", "ルールを読む"],
])
  test(`the page's first sentence and its rules read right in ${lang}`, async ({ page, baseURL }) => {
    await open(page, baseURL, `?lang=${lang}`);
    await expect(page.locator('[data-say="pitch"]')).toHaveText(pitch);
    await expect(page.locator(".rules summary")).toHaveText(rules);
    await expect(page.locator(".rules a")).toHaveText(all);
  });

test("the embed page draws the game its address names, in its language, with the credit line", async ({
  page,
  baseURL,
}) => {
  const errors = await open(page, baseURL, "embed.html?game=salpakan&material=wood&pieces=tiles&lang=ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator("h1")).toHaveText("軍人：サルパカン・クラシック");
  await expect(page.locator(".gj-cell")).toHaveCount(72);
  await expect(page.locator("kazoku-page-credits")).toContainText("Gunjin");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
  expect((await new AxeBuilder({ page }).analyze()).violations.map(({ id }) => id)).toEqual([]);
  expect(errors).toEqual([]);
});

test("the credit line shows without scrolling in the frame the iframe code asks for", async ({ page, baseURL }) => {
  const { frameHeight } = await import("../demo/snippets.js");
  for (const [game, size] of [
    ["hidden-hasami", 480],
    ["luzhanqi-mini", 320],
    ["salpakan", 320],
  ]) {
    await page.setViewportSize({ width: size, height: frameHeight({ game, size }) });
    await open(page, baseURL, `embed.html?game=${game}&lang=en`);
    await expect(page.locator("kazoku-page-credits")).toBeInViewport({ ratio: 1 });
  }
});

test("Put it in your page: the choices reach the code, the picture and the embed page", async ({ page, baseURL }) => {
  const errors = await open(page, baseURL, "?lang=en");
  const panel = page.getByTestId("embed-panel");
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.locator('[part="code"]')).toContainText('createMatch("hidden-hasami", { width: 9, height: 9 })');
  await panel.locator('[data-choice="board"] [data-value="7"]').click();
  await expect(panel.locator('[part="code"]')).toContainText("{ width: 7, height: 7 }");
  await panel.locator('[data-choice="game"] [data-value="salpakan"]').click();
  await expect(panel.locator('[data-choice="board"] [data-value="9"]')).toBeDisabled();
  await expect(panel.locator('[part="code"]')).toContainText('createMatch("salpakan")');
  await expect(panel.locator(".gj-cell")).toHaveCount(72);
  await panel.locator('[data-choice="size"] [data-value="320"]').click();
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(panel.locator('[part="code"]')).toContainText('width="320"');
  await expect(panel.locator('[part="code"]')).toContainText("embed.html?game=salpakan&amp;");
  // The frame loads when it comes into view.
  await panel.locator("iframe").scrollIntoViewIfNeeded();
  await expect(panel.frameLocator("iframe").locator(".gj-cell")).toHaveCount(72);
  expect(errors).toEqual([]);
});
