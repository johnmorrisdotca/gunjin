---
title: TypeScript and Node
section: how-to
order: 20
description: Use the package's types, and run the rules on a server with no DOM.
---

The package ships its own TypeScript types. The rules are plain functions, so they run the same in Node and in a browser.

```ts
import type { GameMode, PlayerView } from "@johnmorrisdotca/gunjin";
import { createMatch, rosterForSetup } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const mode: GameMode = "salpakan";
const match = createMatch(mode);
const view: PlayerView = viewForPlayer(match, 0);
console.log(rosterForSetup(match, 0).length, view.phase);

// @ts-expect-error a mode is one of the five game keys, not any text
const wrong: GameMode = "chess";
console.log(wrong);
```

`@ts-expect-error` is there to show that the compiler refuses the wrong value.

## On a server

A server needs no DOM. It keeps the whole match, and sends each player only their own view.

```mjs
// A server holds the whole match and sends each player only what that player may see. No DOM, no browser globals.
import { createMatch, rosterForSetup, submitSetup } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const match = createMatch("hidden-hasami", { width: 9, height: 9 });
const placements = rosterForSetup(match, 0).map((kind, x) => ({ kind, x, y: 8 }));
const next = submitSetup(match, 0, placements, match.setupStep);
// While the device changes hands the board is covered: a view holds no pieces at all.
console.log(next.phase, viewForPlayer(next, 1).pieces);
```
