import { expect, test } from "@playwright/test";
import { servePages } from "./serve.mjs";

/** The page links stand in the header on a desk and in the Menu on a phone. */
async function pageLink(page, find) {
  const link = page.locator("header nav > a").and(find);
  if (await link.isVisible()) return link;
  await page.locator("header kazoku-menu.fam-menu .opener").click();
  return page.locator("header kazoku-menu.fam-menu a").and(find);
}

test("Docs follows initial and live language under the Pages prefix", async ({ page, baseURL }) => {
  await servePages(page, baseURL);
  await page.goto(`${baseURL}?lang=ja`);
  const docs = page.locator('header nav > [data-say="pageDocs"]');
  await expect(docs).toHaveText("ドキュメント");
  await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator('kazoku-language-picker button[data-v="en"]').click();
  await page.keyboard.press("Escape");
  await expect(docs).toHaveAttribute("href", "docs/index.html");
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator('kazoku-language-picker button[data-v="ja"]').click();
  await page.keyboard.press("Escape");
  await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
  await expect(page).toHaveURL(`${baseURL}docs/ja/index.html`);
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
});
test("API reference returns to the native player through Japanese docs", async ({ page, baseURL }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await servePages(page, baseURL);
  await page.goto(`${baseURL}api.html`);
  await expect(page.locator("h1")).toHaveText("Gunjin API: every export");
  await page.locator("#hasami-createHasamiMatch h3 a").click();
  await expect(page.locator("h1")).toContainText("createHasamiMatch");
  await expect(page.locator("main")).toContainText("size");
  await page.locator("header .lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await (await pageLink(page, page.getByRole("link", { name: "デモ", exact: true }))).click();
  await expect(page.locator("#player .gj-root")).toBeVisible();
  expect(errors).toEqual([]);
});

test("How to play explains the games in both languages and leads to the full rules", async ({ page, baseURL }) => {
  await servePages(page, baseURL);
  await page.goto(`${baseURL}?lang=en#how`);
  const facts = page.locator("#how .fam-facts dd");
  await expect(facts).toHaveText(Array(8).fill(/[a-z]/));
  await expect(page.locator('#how a[href="rules.md"]')).toBeVisible();
  await page.goto(`${baseURL}?lang=ja#how`);
  await page.reload();
  await expect(facts).toHaveText(Array(8).fill(/[ぁ-ん]/));
  await page.locator('[data-family-tabs] [role="tab"][href="#play"]').click();
  await expect(page.locator("#player .gj-root")).toBeVisible();
});
