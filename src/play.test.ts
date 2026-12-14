// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createHasamiMatch } from "./hasami.ts";
import { mountGunjin } from "./play.ts";
import { decodePublicReplay } from "./replay.ts";
import type { PublicPosition } from "./types.ts";

const newMatch = () => createHasamiMatch({ width: 7, height: 7 });
const makeHost = () => document.body.appendChild(document.createElement("div"));
const square = (host: HTMLElement, index: number) => host.querySelector<HTMLButtonElement>(`[data-cell="${index}"]`)!;
const status = (host: HTMLElement) => host.querySelector('[role="status"]')?.textContent;

function clickButton(host: HTMLElement, name: string) {
  const button = Array.from(host.querySelectorAll("button")).find((item) => item.textContent === name);
  expect(button, name).toBeDefined();
  button!.click();
}

function placeHomeRow(host: HTMLElement, first: number) {
  for (let index = first; index < first + 7; index += 1) square(host, index).click();
  clickButton(host, "Finish setup");
}

afterEach(() => {
  document.body.replaceChildren();
});

describe("the native hotseat player", () => {
  it("validates setup and clears the board and private roles for the device handoff", () => {
    const host = makeHost();
    const onChange = vi.fn<(position: PublicPosition) => void>();
    const game = mountGunjin(host, newMatch(), { onChange });
    expect(host.querySelector(".gj-setup-count")?.textContent).toContain("1 / 7");

    square(host, 0).click();
    clickButton(host, "Finish setup");
    expect(status(host)).toBe("That setup does not meet this mode's placement rules.");
    expect(game.view().phase).toBe("setup");
    expect(onChange).not.toHaveBeenCalled();

    square(host, 42).click();
    expect(host.querySelector(".gj-setup-count")?.textContent).toContain("2 / 7");
    clickButton(host, "Remove last piece");
    expect(host.querySelector(".gj-setup-count")?.textContent).toContain("1 / 7");
    placeHomeRow(host, 42);

    expect(host.querySelector("[data-cell]")).toBeNull();
    expect(host.querySelector("svg")).toBeNull();
    expect(host.querySelector("h2")?.textContent).toBe("Blue");
    expect(game.view()).toMatchObject({ phase: "pass", pieces: null, ownSetup: null });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ phase: "pass", pieces: null }));
    expect(decodePublicReplay(game.replay())?.events).toEqual([]);

    clickButton(host, "Pass device");
    expect(game.view()).toMatchObject({ phase: "setup", viewer: 1, ownSetup: [] });
    placeHomeRow(host, 0);
    clickButton(host, "Pass device");

    expect(square(host, 0).getAttribute("aria-label")).toBe("Opponent piece");
    expect(game.view().pieces?.find((piece) => piece.owner === 1)).toEqual({
      owner: 1,
      x: 0,
      y: 0,
      kind: null,
      hidden: true,
    });
    const observer = onChange.mock.lastCall?.[0];
    expect(observer?.pieces).toHaveLength(14);
    expect(observer?.pieces?.every((piece) => piece.hidden && !("kind" in piece) && !("id" in piece))).toBe(true);
  });

  it("moves keyboard focus, plays a highlighted move, and finishes only after both sides agree", () => {
    const host = makeHost();
    const onFinish = vi.fn();
    const game = mountGunjin(host, newMatch(), { onFinish });
    placeHomeRow(host, 42);
    clickButton(host, "Pass device");
    placeHomeRow(host, 0);
    clickButton(host, "Pass device");

    square(host, 0).focus();
    square(host, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
    expect(document.activeElement).toBe(square(host, 0));
    square(host, 0).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
    expect(document.activeElement).toBe(square(host, 1));
    expect(square(host, 0).tabIndex).toBe(-1);
    expect(square(host, 1).tabIndex).toBe(0);

    square(host, 0).click();
    expect(status(host)).toBe("Choose one of your pieces.");
    square(host, 42).click();
    expect(square(host, 35).getAttribute("aria-description")).toBe("Choose a highlighted destination.");
    square(host, 35).click();
    expect(game.view().phase).toBe("pass");
    expect(decodePublicReplay(game.replay())?.events).toEqual([
      { turn: 1, player: 0, from: { x: 0, y: 6 }, to: { x: 0, y: 5 }, capturedCells: [], capturedCount: 0 },
    ]);
    clickButton(host, "Pass device");

    clickButton(host, "Offer draw");
    expect(game.view()).toMatchObject({ phase: "pass", viewer: 0, drawOffer: 1 });
    expect(onFinish).not.toHaveBeenCalled();
    clickButton(host, "Pass device");
    clickButton(host, "Accept draw");
    expect(onFinish).toHaveBeenCalledExactlyOnceWith({ winner: null, reason: "agreed-draw" });
    expect(status(host)).toBe("Draw. The players agreed to a draw.");
    expect(decodePublicReplay(game.replay())?.result).toEqual({ winner: null, reason: "agreed-draw" });
  });

  it("says a draw in French with the same punctuation as English", () => {
    const host = makeHost();
    const game = mountGunjin(host, newMatch());
    placeHomeRow(host, 42);
    clickButton(host, "Pass device");
    placeHomeRow(host, 0);
    clickButton(host, "Pass device");
    game.set({ language: "fr" });
    clickButton(host, "Proposer une partie nulle");
    clickButton(host, "Passer l'appareil");
    clickButton(host, "Accepter la partie nulle");
    expect(status(host)).toBe("Partie nulle. Les joueurs se sont entendus sur une partie nulle.");
    expect(game.view().phase).toBe("finished");
  });

  it("updates one mount's locale and preserves another mount when destroyed", () => {
    const host = makeHost();
    const first = mountGunjin(host, newMatch());
    const other = makeHost();
    mountGunjin(other, newMatch());
    first.set({ language: "ja", material: "slate", pieceStyle: "tiles" });
    expect(status(host)).toBe("自陣にすべての駒を置いてから配置を確定します。");
    expect(status(other)).toBe("Place every piece in your home area, then submit your side.");
    first.destroy();
    first.set({ language: "en" });
    expect(host.childElementCount).toBe(0);
    expect(square(other, 0)).toBeInstanceOf(HTMLButtonElement);
  });
});
