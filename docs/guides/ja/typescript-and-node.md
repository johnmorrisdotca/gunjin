---
title: TypeScript と Node
section: how-to
order: 20
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型定義はパッケージに含まれています。ルールは純粋関数なので、Node でもブラウザーでも同じように動きます。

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

`@ts-expect-error` は、間違った値をコンパイラーが受け付けないことを示すためのものです。

## サーバーで使う

サーバーに DOM は要りません。対局の全データはサーバーに置き、各プレイヤーにはその人に見せてよい情報だけを送ります。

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
