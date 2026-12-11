import { describe, expect, it } from "vitest";
import { createHasamiMatch } from "./hasami.ts";
import { decodePublicReplay } from "./replay.ts";
import { decodeTrustedMatch, encodeTrustedMatch } from "./trusted.ts";

const replay = {
  version: 1,
  mode: "hidden-hasami",
  width: 7,
  height: 7,
  events: [
    {
      turn: 1,
      player: 0,
      from: { x: 2, y: 6 },
      to: { x: 2, y: 5 },
      capturedCells: [{ x: 1, y: 5 }],
      capturedCount: 1,
    },
  ],
};
const event = replay.events[0]!;

describe("public replay decoding", () => {
  it("returns just public fields, including battle ranks only in Hidden Capture Flag", () => {
    const revealed = [
      { owner: 0, kind: "miner", privateId: "attacker" },
      { owner: 1, kind: "bomb", privateId: "defender" },
      { owner: 2, kind: "flag" },
    ];
    const privateEvent = { ...event, from: { ...event.from, id: "a" }, revealed, privateSetups: [[{ kind: "flag" }]] };
    const result = { winner: 0, reason: "objective-captured" };
    const record = { ...replay, events: [privateEvent], result: { ...result, proof: "host only" } };
    const hidden = decodePublicReplay(JSON.stringify(record));
    expect(hidden).toEqual({ ...replay, result });
    const battle = decodePublicReplay(JSON.stringify({ ...record, mode: "stratego-lite", width: 10, height: 10 }));
    expect(battle?.events[0]?.revealed).toEqual([
      { owner: 0, kind: "miner" },
      { owner: 1, kind: "bomb" },
    ]);
  });

  it.each([
    ["version changes", { ...replay, version: 2 }],
    ["mode names are unknown", { ...replay, mode: "other" }],
    ["dimensions do not match the rules", { ...replay, width: 8 }],
    ["the event list is missing", { ...replay, events: null }],
    ["turn numbers repeat", { ...replay, events: [event, event] }],
    ["the acting side is invalid", { ...replay, events: [{ ...event, player: 2 }] }],
    ["a move starts outside the board", { ...replay, events: [{ ...event, from: { x: -1, y: 6 } }] }],
    ["a move ends outside the board", { ...replay, events: [{ ...event, to: { x: 2, y: 7 } }] }],
    ["capture coordinates are invalid", { ...replay, events: [{ ...event, capturedCells: [{ x: 0.5, y: 0 }] }] }],
    ["capture totals disagree", { ...replay, events: [{ ...event, capturedCount: 0 }] }],
    ["an event has an unknown outcome", { ...replay, events: [{ ...event, outcome: { winner: 1, reason: "other" } }] }],
    ["the result names an invalid winner", { ...replay, result: { winner: false, reason: "resigned" } }],
  ])("refuses a record when %s", (_label, record) => {
    expect(decodePublicReplay(JSON.stringify(record))).toBeNull();
  });

  it("refuses broken and oversized JSON", () => {
    expect(decodePublicReplay("{")).toBeNull();
    expect(decodePublicReplay(JSON.stringify({ ...replay, note: "x".repeat(200_000) }))).toBeNull();
  });
});

describe("trusted storage decoding", () => {
  const match = createHasamiMatch({ width: 7, height: 7 });
  const piece = { id: "leader", owner: 0, kind: "leader", x: 0, y: 6 } as const;

  it("keeps a valid private placement in the trusted record alone", () => {
    const saved = { ...match, privateSetups: [[piece], []] } satisfies typeof match;
    const code = encodeTrustedMatch(saved);
    expect(decodeTrustedMatch(code)).toEqual(saved);
    expect(decodePublicReplay(code)).toBeNull();
    expect(decodeTrustedMatch(JSON.stringify(replay))).toBeNull();
  });

  it.each([
    ["dimensions", { ...match, height: 8 }],
    ["phase", { ...match, phase: "other" }],
    ["turn", { ...match, turn: -1 }],
    ["setup step", { ...match, setupStep: 3 }],
    ["pass reason", { ...match, passPurpose: "other" }],
    ["draw offer owner", { ...match, drawOffer: 2 }],
    ["private setup slots", { ...match, privateSetups: [[]] }],
    ["private piece rank", { ...match, privateSetups: [[{ ...piece, kind: "marshal" }], []] }],
    ["piece's owner", { ...match, pieces: [{ ...piece, owner: -1 }] }],
    ["piece's location", { ...match, pieces: [{ ...piece, x: 7 }] }],
  ])("refuses invalid %s", (_label, input) => {
    expect(decodeTrustedMatch(JSON.stringify({ version: 1, match: input }))).toBeNull();
  });

  it("refuses an unknown envelope version and broken or oversized JSON", () => {
    expect(decodeTrustedMatch(JSON.stringify({ version: 2, match }))).toBeNull();
    expect(decodeTrustedMatch("{")).toBeNull();
    expect(decodeTrustedMatch(JSON.stringify({ version: 1, match, note: "x".repeat(250_000) }))).toBeNull();
  });
});
