---
title: 対局の使用例
section: how-to
order: 12
description: 遅れて届いた手、対局の終了、保存、非公開の情報を守るホストの例です。
---

## 遅れて届いた手は受け付けない

駒を動かすときは、その操作を行った手番を指定します。同じ要求が二度届いたり、相手がすでに指したあとに届いたりしても、対局データは変わりません。配置（`expectedSetupStep`）や端末の受け渡しも同じです。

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

## 投了や合意で対局を終える

対局は盤上の決着を待たずに終えられます。手番のプレイヤーが投了すると、そのことが公開され、相手の勝ちになります。引き分けを提案することもできます。提案すると、通常の受け渡しと同じように盤を隠して相手に端末を渡します。相手は提案に同意するか断るかを選べます。そのまま駒を動かしても、断ったことになります。どの呼び出しでも対象の手番を指定します。操作する側が違う場合、古い手番を指定した場合、またはプレイ中でない場合は、`RangeError` が発生し、対局データは変わりません。4つの関数はどのゲームの対局にも使え、`/gunjin-shogi` と `/stratego-lite` から公開しています。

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

## ホスト用と公開用の記録を保存する

用途の異なる2種類の記録を残します。**ホスト用の記録**には双方の駒の階級が入り、対局を動かすコードだけが使います。**公開棋譜**にはルール上隠す階級が入らないため、誰にでも見せられます。公開棋譜から対局を再開することはできません。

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

## 非公開の情報を守るホスト

2台の端末で対局を進めるサーバーのルートやワーカーは、次のように書けます。ホスト用の記録を持ち、要求を一つずつエンジンで反映し、応答には要求したプレイヤーに見せてよい情報だけを返します。駒が動いたあとは、相手が端末を受け取ったと知らせるまで、どちらにも盤は表示されません。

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
