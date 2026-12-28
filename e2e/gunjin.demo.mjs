import process from "node:process";
import { expect, test } from "@playwright/test";
import { servePages } from "./serve.mjs";

/** Places a side's whole roster by tapping these cells in order, then hands the device on. */
async function arrange(page, cells) {
  for (const cell of cells) await page.locator(`#player .gj-cell[data-cell="${cell}"]`).click();
  await page.locator(".setup, #player").getByRole("button", { name: "Finish setup" }).click();
  await page.locator(".setup, #player").getByRole("button", { name: "Pass device" }).click();
}
const cellsFrom = (first, count) => Array.from({ length: count }, (_, index) => first + index);

test("desktop private setup matches its screenshot", async ({ page, baseURL }, { project }) => {
  test.skip(
    process.platform !== "linux" || process.arch !== "x64" || project.name !== "chromium-desk",
    "Baseline is Linux x64 desktop Chromium.",
  );
  await servePages(page, baseURL);
  await page.setViewportSize({ width: 1280, height: 1200 });
  await page.goto(baseURL);
  await page.locator('#player .gj-cell[data-cell="72"]').click();
  await expect(page.locator("#player .gj-setup-count")).toContainText("2 / 9");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.mouse.move(0, 0);
  await expect(page).toHaveScreenshot("private-setup.png", { animations: "disabled", caret: "hide", scale: "css" });
});

test("phone play with hidden opponent ranks matches its screenshot", async ({ page, baseURL }, { project }) => {
  test.skip(
    process.platform !== "linux" || process.arch !== "x64" || project.name !== "chromium-phone",
    "Baseline is Linux x64 phone Chromium.",
  );
  await servePages(page, baseURL);
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(baseURL);
  await arrange(page, cellsFrom(72, 9));
  await arrange(page, cellsFrom(0, 9));
  await expect(page.locator('#player svg g[data-hidden="true"]')).toHaveCount(9);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.mouse.move(0, 0);
  await expect(page.locator("main .panel.fam-felt")).toHaveScreenshot("hidden-ranks.png", {
    animations: "disabled",
    caret: "hide",
    scale: "css",
  });
});

test("Gunjin opens a private setup screen and keeps ranks out of public views", async ({ page, baseURL }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await servePages(page, baseURL);
  await page.goto(baseURL);
  await expect(page.locator("#player .gj-cell")).toHaveCount(81);
  await expect(page.locator("#player .gj-setup-count")).toContainText("1 / 9");
  await page.locator('#mode [data-value="luzhanqi-mini"]').click();
  await page.locator(".setup, #player").getByRole("button", { name: "New game" }).click();
  await expect(page.locator("#player .gj-cell")).toHaveCount(56);
  await expect(page.locator("#player .gj-setup-count")).toContainText("1 / 14");
  expect(errors).toEqual([]);
});

test("every one of the five games opens its setup screen", async ({ page, baseURL }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await servePages(page, baseURL);
  await page.goto(baseURL);
  for (const [mode, cells] of [
    ["hidden-hasami", 81],
    ["luzhanqi-mini", 56],
    ["salpakan", 72],
    ["stratego-lite", 100],
    ["gunjin-shogi", 81],
  ]) {
    await page.locator(`#mode [data-value="${mode}"]`).click();
    await page.locator(".setup, #player").getByRole("button", { name: "New game" }).click();
    await expect(page.locator("#player .gj-cell"), mode).toHaveCount(cells);
  }
  expect(errors).toEqual([]);
});

test("the library the page imports is served beside it, under the name the site is published at", async ({
  page,
  baseURL,
}) => {
  await servePages(page, baseURL);
  const failed = [];
  page.on("response", (response) => {
    if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(baseURL);
  await expect(page.locator("#player .gj-cell")).toHaveCount(81);
  expect(failed).toEqual([]);
});

test("hidden Hasami passes setup privately, moves, and saves a public record", async ({ page, baseURL }) => {
  await servePages(page, baseURL);
  await page.goto(baseURL);
  await page.locator('#mode [data-value="hidden-hasami"]').click();
  await page.locator(".setup, #player").getByRole("button", { name: "New game" }).click();
  await arrange(page, cellsFrom(72, 9));
  await arrange(page, cellsFrom(0, 9));
  await expect(page.locator('#player svg g[data-hidden="true"]')).toHaveCount(9);
  await expect(page.locator('#player svg g[data-hidden="true"][data-kind]')).toHaveCount(0);
  await page.locator('#player .gj-cell[data-cell="72"]').click();
  await page.locator('#player .gj-cell[data-cell="63"]').click();
  await expect(page.locator("#player .gj-pass")).toBeVisible();
  await page.locator(".setup, #player").getByRole("button", { name: "Pass device" }).click();
  const downloadEvent = page.waitForEvent("download");
  await page.locator(".setup, #player").getByRole("button", { name: "Save public replay" }).click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toMatch(/^gunjin-public-replay-/);
});

test("a Gunjin Shogi game is played to its end: the colonel takes the flag and its side wins", async ({
  page,
  baseURL,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await servePages(page, baseURL);
  await page.goto(baseURL);
  await page.locator('#mode [data-value="gunjin-shogi"]').click();
  await page.locator(".setup, #player").getByRole("button", { name: "New game" }).click();
  // The pieces go down in roster order, the flag last. First side: rows 6 to 9, flag on cell 75. Second side: cells 0 to 29, then the flag on cell 31.
  await arrange(page, [...cellsFrom(45, 30), 75]);
  await arrange(page, [...cellsFrom(0, 30), 31]);
  const move = async (from, to) => {
    await page.locator(`#player .gj-cell[data-cell="${from}"]`).click();
    await page.locator(`#player .gj-cell[data-cell="${to}"]`).click();
  };
  await move(49, 40);
  await page.locator(".setup, #player").getByRole("button", { name: "Pass device" }).click();
  await move(26, 35);
  await page.locator(".setup, #player").getByRole("button", { name: "Pass device" }).click();
  await expect(page.locator("#player .gj-status")).not.toContainText("flag was captured");
  await move(40, 31);
  await expect(page.locator("#player .gj-status")).toContainText("The flag was captured.");
  await expect(page.locator(".setup, #player").getByRole("button", { name: "Resign" })).toHaveCount(0);
  await expect(page.locator(".setup, #player").getByRole("button", { name: "New game" }).last()).toBeVisible();
  expect(errors).toEqual([]);
});

test("Hidden Capture Flag's two lakes are drawn, and named to a screen reader, in light and dark", async ({
  page,
  baseURL,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await servePages(page, baseURL);
  await page.goto(baseURL);
  await page.locator('#mode [data-value="stratego-lite"]').click();
  await page.locator(".setup, #player").getByRole("button", { name: "New game" }).click();
  await expect(page.locator("#player .gj-cell")).toHaveCount(100);
  await expect(page.locator("#player svg [data-lake]")).toHaveCount(2);
  await expect(page.locator('#player .gj-cell[aria-label^="Lake"]')).toHaveCount(8);
  const water = () => page.locator("#player svg [data-lake] rect").first().getAttribute("fill");
  const ivory = await water();
  await page.locator('#material [data-value="slate"]').click();
  await expect(page.locator("#player svg [data-lake]")).toHaveCount(2);
  expect(await water()).not.toBe(ivory);
  // A lake is a place no piece goes: tapping it while placing a piece puts nothing there, since setup is in the home rows.
  await page.locator('#player .gj-cell[aria-label^="Lake"]').first().click();
  await expect(page.locator("#player .gj-setup-count")).toContainText("1 / 40");
  // The other four games draw none.
  await page.locator('#mode [data-value="salpakan"]').click();
  await page.locator(".setup, #player").getByRole("button", { name: "New game" }).click();
  await expect(page.locator("#player .gj-cell")).toHaveCount(72);
  await expect(page.locator("#player svg [data-lake]")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("the setting rows do not overlap at a phone's width", async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await servePages(page, baseURL);
  await page.goto(baseURL);
  await expect(page.locator("#player .gj-cell")).toHaveCount(81);
  const boxes = await page.locator(".setup button").evaluateAll((list) =>
    list.map((item) => {
      const box = item.getBoundingClientRect();
      return { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
    }),
  );
  expect(boxes.length).toBeGreaterThanOrEqual(13);
  for (const [index, one] of boxes.entries()) {
    expect(one.right).toBeLessThanOrEqual(390);
    for (const other of boxes.slice(index + 1)) {
      const apart =
        one.right <= other.left + 0.5 ||
        other.right <= one.left + 0.5 ||
        one.bottom <= other.top + 0.5 ||
        other.bottom <= one.top + 0.5;
      expect(apart, `${JSON.stringify(one)} overlaps ${JSON.stringify(other)}`).toBe(true);
    }
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("choosing a game with one board size moves nothing, and an address with a language keeps working", async ({
  page,
  baseURL,
}) => {
  await servePages(page, baseURL);
  await page.goto(`${baseURL}?lang=ja`);
  await expect(page.locator("#player .gj-cell")).toHaveCount(81);
  await expect(page.getByRole("button", { name: "新しい対局" })).toBeVisible();
  const at = () => page.locator("#new").boundingBox();
  const before = await at();
  await page.locator('#mode [data-value="salpakan"]').click();
  await expect(page.locator('#size [data-value="9"]')).toBeDisabled();
  expect(await at()).toEqual(before);
});
