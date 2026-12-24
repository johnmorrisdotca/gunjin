import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { servePages } from "./serve.mjs";

for (const { name, path, lang, theme, ready } of [
  { name: "English demo setup", path: "?lang=en", lang: "en", theme: "light", ready: "#player .gj-setup-count" },
  { name: "Japanese demo setup", path: "?lang=ja", lang: "ja", theme: "dark", ready: "#player .gj-setup-count" },
  { name: "English docs", path: "docs/index.html", lang: "en", theme: "light", ready: "main h1" },
  { name: "Japanese docs", path: "docs/ja/index.html", lang: "ja", theme: "dark", ready: "main h1" },
  { name: "API index", path: "api.html", lang: "en", theme: "light", ready: "main h1" },
]) {
  test(`${name} passes WCAG 2.1 AA axe checks`, async ({ page, baseURL }) => {
    await page.route("**/*", (route) => route.abort());
    await servePages(page, baseURL);
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(new URL(path, baseURL).href);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator(ready)).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
  });
}
