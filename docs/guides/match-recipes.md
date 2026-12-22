---
title: Match recipes
section: how-to
order: 12
description: Late moves, endings, saved games and a host that keeps the secret.
---

## A move that is late is refused

A move names the turn it was made for, so a request that arrives twice, or after the other side has moved, does not change the match. The same goes for a setup (`expectedSetupStep`) and a handoff.

```ts
import { createHasamiMatch, hasamiRoster, playHasamiMove, submitHasamiSetup } from "@johnmorrisdotca/gunjin/hasami";
import { acknowledgePass } from "@johnmorrisdotca/gunjin/gunjin-shogi";

const roster = hasamiRoster(7);
const homeRow = (player: 0 | 1) => roster.map((kind, x) => ({ kind, x, y: player === 0 ? 6 : 0 }));
let match = createHasamiMatch({ width: 7, height: 7 });
match = submitHasamiSetup(match, 0, homeRow(0), match.setupStep);
match = acknowledgePass(match, 1, match.turn);
match = submitHasamiSetup(match, 1, homeRow(1), match.setupStep);
match = acknowledgePass(match, 0, match.turn);

const move = { from: { x: 0, y: 6 }, to: { x: 0, y: 5 }, expectedTurn: match.turn };
const after = playHasamiMove(match, 0, move);
try {
  playHasamiMove(after, 0, move);                        // the same request again, a turn late
} catch (error) {
  console.log(error instanceof RangeError);              // true: nothing was changed
}
console.log(match.turn, after.turn);                     // the first match is untouched: every call returns a new one
```

## End a match by resigning or by agreement

A match need not end on the board. The side to move may resign, which is public and gives the match to the other side, or offer a draw. An offer passes the device to the other side, behind the cover like any handoff, and that side accepts it, declines it or simply moves, which declines it. Every call names the turn it was made for, and a call by the wrong side, for a stale turn or outside play throws a `RangeError` and changes nothing. The four calls take a match of any mode and are exported by `/gunjin-shogi` and `/stratego-lite`.

```ts
import { createHasamiMatch, hasamiRoster, submitHasamiSetup } from "@johnmorrisdotca/gunjin/hasami";
import { acceptDraw, acknowledgePass, declineDraw, offerDraw, resignMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";

const roster = hasamiRoster(7);
const homeRow = (player: 0 | 1) => roster.map((kind, x) => ({ kind, x, y: player === 0 ? 6 : 0 }));
let match = createHasamiMatch({ width: 7, height: 7 });
match = submitHasamiSetup(match, 0, homeRow(0), match.setupStep);
match = acknowledgePass(match, 1, match.turn);
match = submitHasamiSetup(match, 1, homeRow(1), match.setupStep);
match = acknowledgePass(match, 0, match.turn);                      // red to move

let offered = offerDraw(match, 0, match.turn);                      // red offers a draw
console.log(offered.phase, offered.currentPlayer, offered.drawOffer);
let asked = acknowledgePass(offered, 1, offered.turn);              // blue has the device and sees the offer
asked = declineDraw(asked, 1, asked.turn);                          // blue declines, and still has the move
console.log(asked.phase, asked.currentPlayer, asked.drawOffer);

offered = offerDraw(match, 0, match.turn);
const drawn = acceptDraw(acknowledgePass(offered, 1, offered.turn), 1, offered.turn);
console.log(drawn.phase, drawn.result);                             // agreed: no winner

const resigned = resignMatch(match, 0, match.turn);                 // red resigns instead
console.log(resigned.phase, resigned.result);
```

```text
pass 1 0
play 1 undefined
finished { winner: null, reason: 'agreed-draw' }
finished { winner: 1, reason: 'resigned' }
```

## Save the game for a host, and for everybody

Two records are kept, and they are not alike. The **trusted** record holds both sides' ranks, and is only for the code that runs the match. The **public replay** holds no rank the rules keep hidden, and can be shown to anybody; it cannot resume a match.

```ts
import { createHasamiMatch, hasamiRoster, submitHasamiSetup } from "@johnmorrisdotca/gunjin/hasami";
import { decodeTrustedMatch, encodeTrustedMatch } from "@johnmorrisdotca/gunjin/trusted";
import { decodePublicReplay, encodePublicReplay } from "@johnmorrisdotca/gunjin";

const roster = hasamiRoster(9);
let match = createHasamiMatch({ width: 9, height: 9 });
match = submitHasamiSetup(match, 0, roster.map((kind, x) => ({ kind, x, y: 8 })), match.setupStep);

const kept = encodeTrustedMatch(match);                    // JSON with every role in it: a database column on the host, never a browser
console.log(JSON.stringify(decodeTrustedMatch(kept)) === JSON.stringify(match)); // true

const shared = encodePublicReplay(match);                  // JSON with no roles: safe to hand to anybody
console.log(shared.includes("leader"), decodePublicReplay(shared)?.mode);        // false hidden-hasami
console.log(decodePublicReplay("not a replay"));           // null: a record that is not a replay is refused, never half read
```

## A host that keeps the secret

This is the shape of a server route or a worker that runs matches for two devices: it keeps the trusted record, applies each request through the engine, and answers with the one player's own view. After a move the board stays covered, for both sides, until the other player says the device has arrived.

```ts
import { createHasamiMatch, hasamiRoster, playHasamiMove, submitHasamiSetup } from "@johnmorrisdotca/gunjin/hasami";
import { acknowledgePass } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { decodeTrustedMatch, encodeTrustedMatch } from "@johnmorrisdotca/gunjin/trusted";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";
import type { MoveAction, Player, PlayerView } from "@johnmorrisdotca/gunjin";

type Answer = { record: string; view: PlayerView };

/** A move: read the record, apply it (this throws on a stale turn or an illegal move), keep the new record, answer with the mover's view. */
function handleMove(record: string, player: Player, action: MoveAction): Answer {
  const match = decodeTrustedMatch(record);
  if (match === null) throw new Error("the record is not a match");
  const next = playHasamiMove(match, player, action);
  return { record: encodeTrustedMatch(next), view: viewForPlayer(next, player) };
}

/** The other player has the device: uncover the board for them, and only for them. */
function handleReady(record: string, player: Player): Answer {
  const match = decodeTrustedMatch(record);
  if (match === null) throw new Error("the record is not a match");
  const next = acknowledgePass(match, player, match.turn);
  return { record: encodeTrustedMatch(next), view: viewForPlayer(next, player) };
}

const roster = hasamiRoster(7);
const homeRow = (player: 0 | 1) => roster.map((kind, x) => ({ kind, x, y: player === 0 ? 6 : 0 }));
let match = createHasamiMatch({ width: 7, height: 7 });
match = submitHasamiSetup(match, 0, homeRow(0), match.setupStep);
match = acknowledgePass(match, 1, match.turn);
match = submitHasamiSetup(match, 1, homeRow(1), match.setupStep);
match = acknowledgePass(match, 0, match.turn);

const moved = handleMove(encodeTrustedMatch(match), 0, { from: { x: 0, y: 6 }, to: { x: 0, y: 5 }, expectedTurn: match.turn });
console.log(moved.view.phase, moved.view.pieces);                 // pass null: the board stays covered
const ready = handleReady(moved.record, 1);
const blue = ready.view.pieces!;
console.log(blue.filter((piece) => piece.owner === 1 && piece.kind !== null).length);  // 7: blue's own pieces, with roles
console.log(blue.filter((piece) => piece.owner === 0 && piece.kind === null).length);  // 7: red's, with none
```
