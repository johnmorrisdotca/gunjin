// The code the demo's panel hands over is the code in examples/, which `pnpm test:usage` builds and runs.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { embedAddress, snippet, USUAL } from "../demo/snippets.js";

const example = (file) => readFileSync(`examples/${file}`, "utf8").replace(/\r\n/g, "\n");

describe("the embed panel's code", () => {
  it("is, at the usual choices, the tested example of each way", () => {
    for (const [kind, file] of [
      ["module", "vite/main.ts"],
      ["react", "react/Game.tsx"],
      ["vue", "vue/Game.vue"],
      ["svelte", "svelte/Game.svelte"],
      ["angular", "angular/game.component.ts"],
    ])
      expect(example(file), kind).toBe(`${snippet(kind, USUAL)}\n`);
    expect(example("cdn-jsdelivr.html")).toContain(snippet("html", USUAL));
    expect(example("iframe.html")).toContain(snippet("iframe", USUAL));
  });

  it("carries every choice into the code and the embed page's address", () => {
    const chosen = { ...USUAL, game: "salpakan", material: "wood", pieces: "tiles", lang: "ja", size: 320 };
    expect(snippet("module", chosen)).toContain('createMatch("salpakan"), {\n  language: "ja",\n  material: "wood"');
    expect(snippet("iframe", chosen)).toContain(
      "embed.html?game=salpakan&amp;material=wood&amp;pieces=tiles&amp;lang=ja",
    );
    expect(embedAddress({ ...USUAL, board: 7 }, "")).toBe(
      "embed.html?game=hidden-hasami&board=7&material=ivory&pieces=ink&lang=en",
    );
  });
});
