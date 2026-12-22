---
title: Board and display recipes
section: how-to
order: 13
description: Compare the games, find the camps, and use the words, colours and events.
---

## The five games, side by side

Every mode makes a match the same way, and the generic calls (`createMatch(mode)`, `rosterForSetup(match, player)`) take any of them.

```ts
import { createMatch, rosterForSetup } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { modeName } from "@johnmorrisdotca/gunjin";

for (const mode of ["hidden-hasami", "luzhanqi-mini", "salpakan", "stratego-lite", "gunjin-shogi"] as const) {
  const match = createMatch(mode);
  console.log(`${modeName("en", mode).padEnd(26)} ${match.width}×${match.height}  ${rosterForSetup(match, 0).length} pieces a side`);
}
```

```text
Hidden Hasami              9×9  9 pieces a side
Luzhanqi Mini              7×8  14 pieces a side
Salpakan Classic           9×8  21 pieces a side
Hidden Capture Flag        10×10  40 pieces a side
Gunjin Shogi · Club Rules  9×9  31 pieces a side
```

## Where the camps and headquarters are

Three modes mark squares on the board: Luzhanqi Mini has camps and headquarters, Gunjin Shogi has headquarters, and Hidden Capture Flag has two 2×2 lakes that no piece may enter or cross. They are public, so `boardFeatures` needs no match, and `drawGunjinBoard` and the player draw them for you.

```ts
import { boardFeatures } from "@johnmorrisdotca/gunjin/views";

const luzhanqi = boardFeatures("luzhanqi-mini", 7, 8);
console.log(luzhanqi.camps.length, luzhanqi.headquarters.length);   // 4 4
console.log(boardFeatures("gunjin-shogi", 9, 9).headquarters);      // four headquarters, two on each back row
console.log(boardFeatures("stratego-lite", 10, 10).lakes.length);   // 8 squares: two lakes of four
console.log(boardFeatures("salpakan", 9, 8));                       // { camps: [], headquarters: [], lakes: [] }
```

## Words in four languages

Names, roles and the words of the player come in English, Japanese, Simplified Chinese and French, and are plain functions, so a screen of your own can use them.

```ts
import { modeName, playerName, roleName, words } from "@johnmorrisdotca/gunjin";

console.log(modeName("ja", "gunjin-shogi"));        // 軍人将棋・将棋部ルール
console.log(roleName("en", "lieutenant-colonel"));  // the piece's name, for a label
console.log(playerName("ja", 1));                   // the second side's name
console.log(words("en").title, "/", words("ja").title);
```

## Take the board's colours from the page

The player's text, buttons and handoff panel take their colours from the page's `--kz-ink` and `--kz-paper` custom properties when the page sets them, so one rule on a parent changes both. The board's material is an option instead (`ivory`, `wood`, `slate`).

```css
#game {
  --kz-ink: #1f2320;
  --kz-paper: #fbf8f1;
}
```

## Watch the match from the page

`onChange` hands over the public position after each change and `onFinish` the result. Neither carries a role, so both are safe to send to a server or a spectator's screen.

```ts no-run
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";

const game = mountGunjin(document.querySelector<HTMLElement>("#game")!, createMatch("gunjin-shogi"), {
  language: "ja",
  material: "slate",
  pieceStyle: "tiles",
  onChange: (position) => console.log(position.phase, position.turn),     // no roles in it
  onFinish: ({ winner, reason }) => console.log(winner, reason),          // 0, 1 or null for a draw
});

game.set({ material: "wood" });          // a look changes at once, without a new match
const record = game.replay();            // the public replay, as JSON: no roles
game.destroy();                          // when the page removes the game
```
