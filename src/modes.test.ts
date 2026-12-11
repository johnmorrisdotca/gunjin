import { describe, expect, it } from "vitest";
import { createHasamiMatch, hasamiRoster, playHasamiMove, submitHasamiSetup } from "./hasami.ts";
import {
  createLuzhanqiMiniMatch,
  luzhanqiMiniRoster,
  playLuzhanqiMiniMove,
  submitLuzhanqiMiniSetup,
} from "./luzhanqi-mini.ts";
import { acknowledgePass } from "./match.ts";
import { createSalpakanMatch, playSalpakanMove, salpakanRoster, submitSalpakanSetup } from "./salpakan.ts";
import type { Player } from "./types.ts";
import { legalMovesForCurrentPlayer, publicPosition } from "./views.ts";

const modes = [
  {
    name: "Hidden Hasami",
    create: () => createHasamiMatch({ width: 7, height: 7 }),
    submit: submitHasamiSetup,
    play: playHasamiMove,
    home: (player: Player) => hasamiRoster(7).map((kind, x) => ({ kind, x, y: player === 0 ? 6 : 0 })),
    front: 6,
    other: createSalpakanMatch,
  },
  {
    name: "Luzhanqi Mini",
    create: createLuzhanqiMiniMatch,
    submit: submitLuzhanqiMiniSetup,
    play: playLuzhanqiMiniMove,
    home: (player: Player) => {
      const back = player === 0 ? 7 : 0;
      const front = player === 0 ? 6 : 1;
      return [
        { kind: "flag", x: 1, y: back },
        { kind: "mine", x: 0, y: back },
        { kind: "mine", x: 2, y: back },
        { kind: "bomb", x: 3, y: back },
        { kind: "bomb", x: 4, y: back },
        ...luzhanqiMiniRoster()
          .filter((kind) => !["flag", "mine", "bomb"].includes(kind))
          .map((kind, index) => ({ kind, x: index < 2 ? index + 5 : index - 2, y: index < 2 ? back : front })),
      ];
    },
    front: 6,
    other: createHasamiMatch,
  },
  {
    name: "Salpakan",
    create: createSalpakanMatch,
    submit: submitSalpakanSetup,
    play: playSalpakanMove,
    home: (player: Player) =>
      salpakanRoster().map((kind, index) => ({
        kind,
        x: index % 9,
        y: player === 0 ? 7 - Math.floor(index / 9) : Math.floor(index / 9),
      })),
    front: 5,
    other: createHasamiMatch,
  },
];

describe.each(modes)("$name public entry", ({ create, submit, play, home, front, other }) => {
  it("opens both private setups and moves without changing earlier states", () => {
    const initial = create();
    const first = submit(initial, 0, home(0), initial.setupStep);
    expect(initial.privateSetups).toEqual([[], []]);
    expect(first.phase).toBe("pass");
    expect(publicPosition(first).pieces).toBeNull();

    const blueSetup = acknowledgePass(first, 1, first.turn);
    const second = submit(blueSetup, 1, home(1), blueSetup.setupStep);
    const ready = acknowledgePass(second, 0, second.turn);
    const from = { x: 0, y: front };
    const to = { x: 0, y: front - 1 };
    const moving = ready.pieces.find((piece) => piece.owner === 0 && piece.x === from.x && piece.y === from.y)!;
    expect(legalMovesForCurrentPlayer(ready, 0)).toContainEqual({ from, to });
    expect(legalMovesForCurrentPlayer(ready, 1)).toEqual([]);
    expect(() => play(ready, 0, { from, to, expectedTurn: 1 })).toThrow();

    const next = play(ready, 0, { from, to, expectedTurn: ready.turn });
    expect(next).toMatchObject({ phase: "pass", turn: 1, currentPlayer: 1 });
    expect(next.pieces).toContainEqual({ ...moving, ...to });
    expect(ready.pieces).toContainEqual({ ...moving, ...from });
  });

  it("rejects a missing piece and a state from another mode", () => {
    const initial = create();
    expect(() => submit(initial, 0, home(0).slice(1), initial.setupStep)).toThrow();
    const foreign = other();
    expect(() => submit(foreign, 0, home(0), foreign.setupStep)).toThrow(/different Gunjin mode/);
    expect(() =>
      play(foreign, 0, { from: { x: 0, y: front }, to: { x: 0, y: front - 1 }, expectedTurn: foreign.turn }),
    ).toThrow(/different Gunjin mode/);
  });
});
