---
title: 盤と表示の使用例
section: how-to
order: 13
description: ゲームの比較、安全地帯と司令部の位置、表示する言葉、色、対局の変化を知る方法の例です。
---

## 5つのゲームを比べる

どのゲームも同じ方法で対局を作れます。共通の関数（`createMatch(mode)`、`rosterForSetup(match, player)`）は、どのゲームにも使えます。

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

## 安全地帯と司令部の位置

3つのゲームには、盤上に特別なマスがあります。陸戦棋ミニには安全地帯と司令部、軍人将棋には司令部、隠し旗取りには駒が入ることも通り抜けることもできない2×2の湖が二つあります。これらは公開情報なので、`boardFeatures` に対局データを渡す必要はありません。`drawGunjinBoard` とプレイヤーはこれらのマスも描きます。

```ts
import { boardFeatures } from "@johnmorrisdotca/gunjin/views";

const luzhanqi = boardFeatures("luzhanqi-mini", 7, 8);
console.log(luzhanqi.camps.length, luzhanqi.headquarters.length);   // 4 4
console.log(boardFeatures("gunjin-shogi", 9, 9).headquarters);      // four headquarters, two on each back row
console.log(boardFeatures("stratego-lite", 10, 10).lakes.length);   // 8 squares: two lakes of four
console.log(boardFeatures("salpakan", 9, 8));                       // { camps: [], headquarters: [], lakes: [] }
```

## 4つの言語の表示文言

名前、駒の階級、プレイヤーの表示文言は、英語、日本語、中国語（簡体字）、フランス語に対応しています。通常の関数で取り出せるので、独自の画面でも使えます。

```ts
import { modeName, playerName, roleName, words } from "@johnmorrisdotca/gunjin";

console.log(modeName("ja", "gunjin-shogi"));        // 軍人将棋・将棋部ルール
console.log(roleName("en", "lieutenant-colonel"));  // the piece's name, for a label
console.log(playerName("ja", 1));                   // the second side's name
console.log(words("en").title, "/", words("ja").title);
```

## ページの色を取り入れる

ページでカスタムプロパティ `--kz-ink` と `--kz-paper` を設定すると、プレイヤーの文字、ボタン、受け渡し画面にその色が反映されます。親要素に一つのルールを書けば、両方の色が変わります。盤の素材はオプション（`ivory`、`wood`、`slate`）で指定します。

```css
#game {
  --kz-ink: #1f2320;
  --kz-paper: #fbf8f1;
}
```

## ページから対局の変化を知る

変更のたびに `onChange` に公開盤面が渡され、対局が終わると `onFinish` に結果が渡されます。どちらにも駒の階級が入らないので、サーバーや観戦画面に送れます。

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
