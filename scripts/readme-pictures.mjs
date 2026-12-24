// Takes the pictures the README shows, from the built demo in `site/`: `pnpm screenshots:readme` (builds the demo, then runs this).
// The family's standard is in johnmorrisdotca/.github (README-STANDARD.md); the shared part is readme-pictures-lib.mjs.
// The page is served to a browser without a port, never fetched from the live site, and is the same each run: each side's pieces
// are placed by tapping cells in roster order, the way a person does, and every picture is of a state the page reaches that way.
// Output: docs/images/<subject>-<desk|phone>-<light|dark>.webp.
import { takePictures } from "./readme-pictures-lib.mjs";

const range = (from, count) => Array.from({ length: count }, (_, at) => from + at);

/**
 * Each game's two setups, as the cells tapped in roster order: the first side takes the bottom rows, the second the top.
 * Luzhanqi Mini's pieces are placed so that its rules hold (mines and bombs on the back row, the flag on a headquarters).
 */
const GAMES = {
  "hidden-hasami-7": { first: range(42, 7), second: range(0, 7) },
  "hidden-hasami-9": { first: range(72, 9), second: range(0, 9) },
  "luzhanqi-mini": {
    first: [42, 43, 44, 45, 46, 47, 48, 49, 51, 52, 53, 54, 55, 50],
    second: [7, 8, 9, 10, 11, 12, 13, 0, 2, 3, 4, 5, 6, 1],
  },
  salpakan: { first: range(51, 21), second: range(0, 21) },
  "stratego-lite": { first: range(60, 40), second: range(0, 40) },
  "gunjin-shogi": { first: [...range(45, 30), 75], second: [...range(0, 30), 31] },
};

/** Start a game of a mode (at a size, for Hidden Hasami), and wait for its setup screen. */
async function begin(page, mode, size) {
  await page.locator(`#mode [data-value="${mode}"]`).click();
  if (size) await page.locator(`#size [data-value="${String(size)}"]`).click();
  await page.getByRole("button", { name: /^(New game|新しい対局)$/ }).click();
  await page.waitForSelector("#player .gj-cell");
}

/** Tap a side's cells in roster order, then give the device on. `handoff` stops at the screen that hides the board. */
async function arrange(page, cells, { handoff = false } = {}) {
  for (const cell of cells) await page.locator(`#player .gj-cell[data-cell="${cell}"]`).click();
  await page.locator("#player .gj-primary").first().click();
  if (handoff) {
    await page.waitForSelector("#player .gj-pass");
    return;
  }
  await page.locator("#player .gj-pass .gj-primary").click();
}

/** Both sides arranged, the first side to move: the board each opens on. */
async function play(page, mode, size) {
  await begin(page, mode, size);
  const { first, second } = GAMES[size ? `${mode}-${size}` : mode];
  await arrange(page, first);
  await arrange(page, second);
  await page.locator("#player .gj-status").waitFor();
}

const PLAYING = (subject, mode, extra = {}) => ({
  subject,
  views: ["desk"],
  ready: "#player .gj-cell",
  target: "#player .gj-root",
  prepare: (page) => play(page, mode, extra.size),
  ...extra,
});

await takePictures({
  shots: [
    // The page from the top: a 7×7 Hidden Hasami game, the first side to move. On a phone, in Japanese.
    {
      subject: "hero",
      views: ["desk", "phone"],
      height: 1204,
      ready: "#player .gj-cell",
      async prepare(page, { view }) {
        if (view === "phone") {
          await page.goto("http://gunjin.test/?lang=ja");
          await page.waitForSelector("#player .gj-cell");
        }
        await play(page, "hidden-hasami", 7);
        if (view === "phone")
          await page
            .locator("#player .gj-root")
            .evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 8));
        else await page.evaluate(() => window.scrollTo(0, 0));
      },
    },
    PLAYING("hasami", "hidden-hasami", { size: 9 }),
    PLAYING("luzhanqi-mini", "luzhanqi-mini"),
    PLAYING("salpakan", "salpakan"),
    PLAYING("capture-flag", "stratego-lite"),
    PLAYING("gunjin-shogi", "gunjin-shogi"),
    // A side's private setup: every piece of Salpakan's roster placed, in the order it is dealt.
    {
      subject: "setup",
      views: ["desk"],
      ready: "#player .gj-cell",
      target: "#player .gj-root",
      async prepare(page) {
        await begin(page, "salpakan");
        for (const cell of GAMES.salpakan.first) await page.locator(`#player .gj-cell[data-cell="${cell}"]`).click();
      },
    },
    // The screen that hides the board while the device changes hands.
    {
      subject: "handoff",
      views: ["phone"],
      ready: "#player .gj-cell",
      target: "#player .gj-root",
      async prepare(page) {
        await begin(page, "luzhanqi-mini");
        await arrange(page, GAMES["luzhanqi-mini"].first, { handoff: true });
      },
    },
    // Slate, and tiles instead of discs: the board's looks are options.
    {
      subject: "slate-tiles",
      views: ["desk"],
      ready: "#player .gj-cell",
      target: "#player .gj-root",
      async prepare(page) {
        await page.locator('#material [data-value="slate"]').click();
        await page.locator('#piece-style [data-value="tiles"]').click();
        await play(page, "gunjin-shogi");
      },
    },
  ],
  // The family's thumbnail, dark thumbnail and icon (scripts/family-thumbnail.mjs): three of the boards the page draws,
  // each from the first side's seat (its own ranks shown, the other side's hidden), in the three materials and both
  // piece styles; the icon is a corner of the Gunjin Shogi board in a frame of its own, the two sides facing each
  // other, without the rank letters.
  thumbnail: {
    ready: "#player .gj-cell",
    target: "#thumbnail-stage",
    icon: { target: "#thumbnail-icon" },
    label: "Gunjin 軍人",
    async prepare(page) {
      const boards = [];
      for (const [mode, material, style] of [
        ["gunjin-shogi", "ivory", "ink"],
        ["stratego-lite", "wood", "ink"],
        ["salpakan", "slate", "tiles"],
      ]) {
        await page.locator(`#material [data-value="${material}"]`).click();
        await page.locator(`#piece-style [data-value="${style}"]`).click();
        await play(page, mode);
        boards.push(
          await page
            .locator("#player .gj-board svg")
            .first()
            .evaluate((svg) => svg.outerHTML),
        );
      }
      await page.evaluate((drawn) => {
        const stage = `<div id="thumbnail-stage" style="display:flex;gap:28px;align-items:center;padding:8px;width:max-content">${drawn.map((svg) => `<div style="width:380px">${svg}</div>`).join("")}</div>`;
        const corner = new DOMParser().parseFromString(drawn[0], "image/svg+xml").documentElement;
        corner.setAttribute("viewBox", "-1 155 158 158");
        for (const text of corner.querySelectorAll('g[data-hidden="false"] text')) text.remove();
        const frame = corner.lastElementChild.cloneNode();
        for (const [name, value] of Object.entries({ x: 0, y: 156, width: 156, height: 156 }))
          frame.setAttribute(name, value);
        corner.append(frame);
        const icon = `<div id="thumbnail-icon" style="width:420px;padding:8px">${corner.outerHTML}</div>`;
        document.body.replaceChildren();
        document.body.insertAdjacentHTML("beforeend", stage + icon);
      }, boards);
    },
  },
});
