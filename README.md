<p align="center"><a href="https://johnmorrisdotca.github.io/gunjin/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/thumbnail.png" alt="Gunjin: three boards seen from one side, Gunjin Shogi, Hidden Capture Flag with its lakes and Salpakan, the other side's ranks hidden." width="1200"></picture></a></p>

<h1 align="center">Gunjin <sub>軍人</sub> — Hidden-rank strategy games</h1>

<p align="center"><strong>Five hidden-rank strategy games, played face to face on one device.</strong><br>
A typed, immutable game engine and a private pass-the-device browser player, in English, Japanese, Simplified Chinese and French.</p>

<p align="center" lang="ja"><strong>駒の階級を隠す5つの戦略ゲームを、1台の端末で向かい合って遊べます。</strong><br>
型付きで元の対局データを書き換えないゲームエンジンと、端末を交代で使いながら非公開の情報を守るブラウザープレイヤーです。英語、日本語、中国語（簡体字）、フランス語に対応しています。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/gunjin/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/gunjin/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/gunjin"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/gunjin?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No runtime dependencies" src="https://img.shields.io/badge/runtime%20dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/gunjin/docs/api/main/index.html"><img alt="15.2 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-15.2%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/gunjin#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/gunjin/"><strong>Play the demo →</strong></a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/gunjin/api.html">API reference</a> · <a href="docs/RULES.md">Rules and adaptations</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/gunjin/"><strong>デモで遊ぶ →</strong></a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/guides/getting-started.html">はじめに</a> · <a href="https://johnmorrisdotca.github.io/gunjin/api.html">API リファレンス</a> · <a href="docs/RULES.md">ルールとその変更点</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hero-desk-light.webp" alt="The demo on a desk: Gunjin's header with the Rules, Docs and API links, the language button and the Menu, a line saying what the page is with a Home link, the settings in rows of buttons (game, board size, board material, piece style and New game), then a 7×7 Hidden Hasami board on green felt with blue's seven plain discs along the top, the line 'Move one piece. Opponent ranks stay hidden.' above it, and red to move" width="600">
</picture>
<br><em>The demo on a desk: a 7×7 Hidden Hasami game, red to move.</em>
<br><em lang="ja">デスクトップでのデモです。7×7の隠し挟み将棋で、赤の手番です。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the same Hidden Hasami board with red's leader (L) and six guards (G) along the bottom, blue's pieces as plain discs along the top, and the Offer draw, Resign and Save public replay buttons under it, in Japanese" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em lang="ja">スマートフォンでは、端末の設定に合わせたライトまたはダークの表示で、日本語で遊べます。</em>
</td>
</tr>
</table>

Gunjin brings five hidden-rank strategy games together behind one small API:
Hidden Hasami, Luzhanqi Mini, Salpakan Classic, Hidden Capture Flag, and
Gunjin Shogi · Club Rules. The rules and adaptations are documented in
[Rules](docs/RULES.md); each mode is named plainly where it differs from a
traditional ruleset.

Gunjin は、隠し挟み将棋、陸戦棋ミニ、サルパカン・クラシック、隠し旗取り、軍人将棋・将棋部ルールの5つを、一つの小さな API にまとめています。[ルール](docs/RULES.md)に各ゲームのルールと変更点をまとめています。従来のルールと異なるゲームは、その違いが分かる名前を付けています。

In every one of them, each player's pieces carry ranks that the other cannot see.
Two people share one screen, so the screen has to keep a secret: a side arranges its
pieces in private, the board is covered while the device changes hands, and what is drawn
for a player, handed to a spectator or saved in a replay never carries a rank the rules
keep from the other side. The engine is a set of pure functions that return new matches; the
browser player is one call.

どのゲームでも、相手の駒の階級は見えません。2人で一つの画面を使うので、画面上でも秘密を守る必要があります。駒の配置は相手に見せずに行い、端末を受け渡す間は盤を隠します。プレイヤーの画面、観戦者に渡す情報、棋譜のいずれにも、ルール上相手に隠す階級は含めません。エンジンは新しい対局データを返す純粋関数の集まりで、ブラウザープレイヤーは一度の呼び出しで使えます。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/gunjin
```

```ts
import { createHasamiMatch, hasamiRoster } from "@johnmorrisdotca/gunjin/hasami";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const match = createHasamiMatch({ width: 7, height: 7 });
console.log(hasamiRoster(7)); // one leader and six guards
console.log(viewForPlayer(match, 0).phase); // "setup"
```

A complete setup is submitted through the mode's entry point, one
player at a time. The browser player takes an authoritative match and handles
private setup, device handoff, play, and public replay download:

駒をすべて配置したら、ゲームごとのエントリーポイントを通じて、一人ずつ配置を確定します。ブラウザープレイヤーに完全な対局データを渡すと、相手に見せない配置、端末の受け渡し、対局、公開棋譜のダウンロードまで扱えます。

```ts no-run
import { createHasamiMatch } from "@johnmorrisdotca/gunjin/hasami";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";

const match = createHasamiMatch({ width: 7, height: 7 });
const game = mountGunjin(document.querySelector<HTMLElement>("#game")!, match, {
  language: "en",
  material: "wood",
  pieceStyle: "tiles",
});
// Call game.destroy() when the page removes the game.
```

The container should have a width and a positioned layout. For a working
match, each side must submit a valid roster before play begins. The
[demo](https://johnmorrisdotca.github.io/gunjin/) shows the full flow.

プレイヤーを置く要素には、幅と位置指定が必要です。対局を始めるには、両者がルールに沿った駒の配置を確定します。一連の流れは[デモ](https://johnmorrisdotca.github.io/gunjin/)で見られます。

## Who it is for / こんな方に

- **Board-game projects** that need rules and validation separate from the UI.
  **ボードゲームの開発**で、ルールとそのチェックを UI から切り離したい方に向いています。
- **Local game nights** that want a private setup and handoff on one screen.
  **集まって遊ぶとき**に、一つの画面で相手に見せずに駒を配置し、端末を受け渡したい方に向いています。
- **Teachers and clubs** comparing five related hidden-rank rule adaptations.
  駒の階級を隠す5つのゲームのアレンジを比べたい**先生やクラブ**に向いています。
- **Web developers** who want an SVG renderer or a small typed engine without
  adopting a UI framework.
  UI フレームワークを導入せずに SVG 描画機能や小さな型付きエンジンを使いたい**ウェブ開発者**に向いています。

## Features / 特長

- **Five hidden-rank games**, each a typed, immutable engine: Hidden Hasami, Luzhanqi Mini, Salpakan Classic, Hidden Capture Flag and Gunjin Shogi · Club Rules, each named plainly where it adapts a traditional ruleset.
  **駒の階級を隠す5つのゲーム**を収録しています。隠し挟み将棋、陸戦棋ミニ、サルパカン・クラシック、隠し旗取り、軍人将棋・将棋部ルールにはそれぞれ型付きエンジンがあり、元の対局データを書き換えません。従来のルールを変えたものには、その違いが分かる名前を付けています。
- **Play locally.** Two people arrange their pieces privately and pass one
  device between turns. Opposing ranks stay hidden in the player view.
  **その場で対戦できます。** 2人が相手に見せずに駒を配置し、手番が変わるたびに1台の端末を渡します。プレイヤーの画面には相手の駒の階級が表示されません。
- **Build your own interface.** Pure functions create matches, validate
  setups and moves, and produce redacted views and public replays.
  **独自の画面を作れます。** 純粋関数で対局を作り、配置や移動がルールに合うかを確かめ、非公開の情報を除いた表示用データや公開棋譜を作れます。
- **Choose a look.** The browser player supports English, Japanese,
  Simplified Chinese or French, three board materials, and two piece styles.
  **見た目を選べます。** ブラウザープレイヤーは英語、日本語、中国語（簡体字）、フランス語に対応し、盤の素材は3種類、駒の形は2種類から選べます。
- **Role-safe by design.** Views, public positions and replay records never carry a hidden rank that the rules keep from the other side; the full match is for trusted host code only.
  **階級を隠す仕組みを備えています。** 表示用データ、公開盤面、棋譜には、ルール上相手に隠す階級は含まれません。完全な対局データは、信頼できるホスト側のコードだけが扱います。
- **Use it anywhere.** Typed ES modules, no runtime dependencies, and no
  framework requirement.
  **実行環境を選びません。** 型付きの ES モジュールで、実行時の依存パッケージはなく、フレームワークも不要です。
- **Playable from the keyboard.** Every cell is a button; the arrow keys move between cells, and Enter or Space chooses. See [Accessibility](#accessibility--アクセシビリティ).
  **キーボードで遊べます。** すべてのマスがボタンになっていて、矢印キーでマスを移り、Enter または Space で選びます。[アクセシビリティ](#accessibility--アクセシビリティ)を参照してください。
- **Stale input is refused.** A setup, a move or a handoff names the step or turn it was made for, so a repeated or late request cannot be applied twice.
  **古い操作は受け付けません。** 配置、駒の移動、端末の受け渡しには、その操作を行った段階や手番を指定します。同じ要求が繰り返し届いたり遅れて届いたりしても、二重に反映されません。

### What's in it / 内容

Each picture is a real game, drawn by the package, taken from [the demo](https://johnmorrisdotca.github.io/gunjin/) with `pnpm screenshots:readme`, in light and dark. Red (the first side) sees its own ranks; the other side's pieces are plain discs.

画像はすべて、このパッケージが描いた実際の対局です。[デモ](https://johnmorrisdotca.github.io/gunjin/)から `pnpm screenshots:readme` でライトとダークの両方を撮影しています。赤（先手）には自分の駒の階級が見え、相手の駒は印のない丸い駒で表示されます。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hasami-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hasami-desk-light.webp" alt="A 9×9 Hidden Hasami board on green felt: red's leader (L) and eight guards (G) along the bottom row, blue's nine plain discs along the top row, and the buttons Offer draw, Resign and Save public replay under it" width="300">
</picture>
<br><em><strong>Hidden Hasami.</strong> One leader and guards that all move alike, hidden from the other side; 7×7 or 9×9. Capture the leader to win.</em>
<br><em lang="ja"><strong>隠し挟み将棋。</strong> 指揮官1枚と護衛があり、どの駒も同じ動き方です。相手には駒の階級が見えません。盤は7×7または9×9で、指揮官を取ると勝ちです。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/luzhanqi-mini-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/luzhanqi-mini-desk-light.webp" alt="A 7×8 Luzhanqi Mini board: red's fourteen pieces in the two bottom rows with their letters (C, O, S, E, B, M, F) and blue's as plain discs at the top, with two headquarters on each back row and two green safe camps in the middle" width="300">
</picture>
<br><em><strong>Luzhanqi Mini.</strong> A small railway-free board with headquarters and safe camps, bombs and mines. Capture the flag.</em>
<br><em lang="ja"><strong>陸戦棋ミニ。</strong> 線路のない小さな盤に司令部と安全地帯があり、爆弾や地雷の駒を使います。軍旗を取るゲームです。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/salpakan-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/salpakan-desk-light.webp" alt="A 9×8 Salpakan Classic board: red's 21 pieces in three rows with ranks such as 5★, Co, Maj, P for private and F for the flag, and blue's 21 pieces as plain discs" width="300">
</picture>
<br><em><strong>Salpakan Classic.</strong> Twenty-one ranked pieces, from five stars down to privates, spies and a flag.</em>
<br><em lang="ja"><strong>サルパカン・クラシック。</strong> 五つ星から兵までの階級の駒や、スパイ、軍旗を合わせて21枚使います。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/capture-flag-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/capture-flag-desk-light.webp" alt="A 10×10 Hidden Capture Flag board: red's forty pieces in four rows labelled Ma, Ge, Co, Maj, Cap, Lt, Sgt, Mi, Sc, B and F, blue's forty as plain discs in the four rows opposite" width="300">
</picture>
<br><em><strong>Hidden Capture Flag.</strong> The forty-piece original roster on a 10×10 board. A fight reveals both ranks, to both sides.</em>
<br><em lang="ja"><strong>隠し旗取り。</strong> 10×10の盤で、元のゲームと同じ40枚の駒を使います。戦闘では、双方に両方の駒の階級が公開されます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/gunjin-shogi-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/gunjin-shogi-desk-light.webp" alt="A 9×9 Gunjin Shogi board: red's thirty-one pieces labelled Ge, LGen, MGen, Co, LtC, Maj, Cap, Lt, 2L, Air, T, Cav, E, M and F in four rows, with a headquarters square on each back row, and blue's pieces as plain discs" width="300">
</picture>
<br><em><strong>Gunjin Shogi · Club Rules.</strong> Thirty-one pieces with aircraft, tanks, engineers and mines, and four headquarters.</em>
<br><em lang="ja"><strong>軍人将棋・将棋部ルール。</strong> 飛行機、戦車、工兵、地雷を含む31枚の駒を使い、盤には司令部が4か所あります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/setup-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/setup-desk-light.webp" alt="The private setup of Salpakan Classic: all twenty-one of red's pieces placed in the bottom three rows in the order they are dealt, the counter 21 / 21, and the buttons Remove last piece and Finish setup" width="300">
</picture>
<br><em><strong>A private setup.</strong> A side taps its pieces onto its home rows, one at a time in the order they are dealt, and removes the last one if it slips.</em>
<br><em lang="ja"><strong>相手に見せない配置。</strong> 自陣のマスをタップして、配られた順に駒を1枚ずつ置きます。置き間違えたら、最後の駒を戻せます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/handoff-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/handoff-phone-light.webp" alt="The handoff screen on a phone: a white panel that says Blue, asks to pass the device to the named player, and has one Pass device button, with the board hidden" width="300">
</picture>
<br><em><strong>The handoff.</strong> The board is covered while the device changes hands, and only the named player can uncover it.</em>
<br><em lang="ja"><strong>端末の受け渡し。</strong> 端末を渡す間は盤を隠し、画面に名前が出たプレイヤーだけが盤を表示できます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/slate-tiles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/slate-tiles-desk-light.webp" alt="A 9×9 Gunjin Shogi board on the slate material with square tile pieces: red's pieces labelled with their ranks and blue's as plain white-centred tiles" width="300">
</picture>
<br><em><strong>Looks.</strong> Three board materials (ivory, wood, slate) and two piece styles (ink discs and tiles), changed at any time.</em>
<br><em lang="ja"><strong>見た目。</strong> 盤の素材はアイボリー、木目、スレートの3種類、駒の形は丸駒と角駒の2種類で、いつでも変えられます。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

Gunjin is two things, each usable without the other: **the engine** (matches, setups, moves, views and replays, as pure functions over plain values) and **the player** (an SVG board and a pass-the-device screen, in one call). The table in [Games and entry points](docs/guides/games-and-entry-points.md#entry-points) says which entry holds which.

Gunjin の**エンジン**と**プレイヤー**は、それぞれ単独で使えます。エンジンは、対局、配置、移動、表示用データ、棋譜を、通常の値を扱う純粋関数で処理します。プレイヤーは、一度の呼び出しで SVG の盤と端末の受け渡し画面を表示します。どのエントリーポイントに何があるかは、[ゲームとエントリーポイント](docs/guides/ja/games-and-entry-points.md#エントリーポイント)の表で確認できます。

### Install under another name / 別の名前でインストール

```sh
npm install stratego-like@npm:@johnmorrisdotca/gunjin
```

```ts no-check
import { GUNJIN_STYLE } from "stratego-like";
console.log(GUNJIN_STYLE.length);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/gunjin
# or: pnpm add @johnmorrisdotca/gunjin
# or: yarn add @johnmorrisdotca/gunjin
```

It is ES modules only, with its types included, and needs Node 22 or later when it runs outside a browser. There is no custom element: the player is `mountGunjin`, called from your own script.

型定義付きの ES モジュールのみを提供します。ブラウザーの外で動かすには Node 22 以降が必要です。カスタム要素はなく、ブラウザープレイヤーを使うには自分のスクリプトから `mountGunjin` を呼び出します。

### 1. The engine on a server / サーバーでエンジンを使う

Every function takes a match and returns a new one; none changes what it was given. Keep the full match, which holds both sides' ranks, in code you trust, and send each player only their own view.

どの関数も対局データを受け取り、渡されたデータを書き換えずに新しい対局データを返します。双方の駒の階級が入った完全な対局データは信頼できるコードに置き、各プレイヤーにはその人に見せてよい情報だけを送ってください。

```ts
import { createHasamiMatch } from "@johnmorrisdotca/gunjin/hasami";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const match = createHasamiMatch({ width: 9, height: 9 });   // an authoritative match: both sides' pieces, when there are some
const forRed = viewForPlayer(match, 0);                      // what red may see
console.log(forRed.phase, forRed.width, forRed.height);      // setup 9 9
```

### 2. The player in a page / ページにプレイヤーを置く

```html
<div id="game"></div>
<script type="module">
  import { createMatch } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/gunjin@0/dist/gunjin-shogi.js";
  import { mountGunjin } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/gunjin@0/dist/play.js";

  mountGunjin(document.getElementById("game"), createMatch("gunjin-shogi"), { language: "en" });
</script>
```

With a bundler, the same two imports are `@johnmorrisdotca/gunjin/gunjin-shogi` and `@johnmorrisdotca/gunjin/play`. The player draws into the element you give it, in that page's own DOM, with its styles scoped under `.gj-root`.

バンドラーを使う場合、同じ二つの読み込み先は `@johnmorrisdotca/gunjin/gunjin-shogi` と `@johnmorrisdotca/gunjin/play` です。プレイヤーはページの DOM にある指定の要素の中に描画し、プレイヤーのスタイルは `.gj-root` の内側だけに適用されます。

### 3. Anything else / その他の使い方

Draw a board from a view with `drawGunjinBoard` and build your own screens, or run the engine in a worker, a test or a server. The recipes are under [Examples](#examples--使用例).

`drawGunjinBoard` で表示用データから盤を描いて独自の画面を作ったり、ワーカーやテスト、サーバーでエンジンを動かしたりできます。手順は[使用例](#examples--使用例)にあります。

## Examples / 使用例

Each example is a whole recipe: copy it, and it works. They are run, in CI, against the built package, so none of them is a guess (`pnpm test:readme`). Output, where there is some, is shown under the example.

どの例もそれだけで完結していて、コピーすればそのまま動きます。推測で書いた例はなく、ビルド済みのパッケージを使って CI で実際に動作を確かめています（`pnpm test:readme`）。出力がある場合は例の下に載せています。

### A whole match, from setup to the first move / 配置から最初の一手まで

A match goes through four phases: `setup` (a side arranges its pieces in private), `pass` (the board is hidden while the device changes hands), `play`, and `finished`. The mode's own entry creates the match, deals the roster, takes a setup and applies a move. `acknowledgePass` is the same for every mode, and is exported by `/gunjin-shogi` and `/stratego-lite`.

対局は `setup`（相手に見せずに駒を配置する）、`pass`（盤を隠して端末を渡す）、`play`、`finished` の4段階をたどります。対局の作成、駒一覧の取得、配置の確定、移動の反映には、そのゲームのエントリーポイントを使います。`acknowledgePass` は全ゲーム共通で、`/gunjin-shogi` と `/stratego-lite` から公開しています。

```ts
import { createHasamiMatch, hasamiRoster, playHasamiMove, submitHasamiSetup } from "@johnmorrisdotca/gunjin/hasami";
import { acknowledgePass } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { legalMovesForCurrentPlayer, viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const roster = hasamiRoster(7);                                     // dealt in this order: one leader, then six guards
const homeRow = (player: 0 | 1) => roster.map((kind, x) => ({ kind, x, y: player === 0 ? 6 : 0 }));

let match = createHasamiMatch({ width: 7, height: 7 });
match = submitHasamiSetup(match, 0, homeRow(0), match.setupStep);   // red arranges its pieces, in private
console.log(match.phase, viewForPlayer(match, 0).pieces);           // the board is hidden while the device changes hands
match = acknowledgePass(match, 1, match.turn);                      // blue has the device
match = submitHasamiSetup(match, 1, homeRow(1), match.setupStep);
match = acknowledgePass(match, 0, match.turn);                      // red again: play begins
console.log(match.phase, match.currentPlayer, legalMovesForCurrentPlayer(match, 0).length);

match = playHasamiMove(match, 0, { from: { x: 0, y: 6 }, to: { x: 0, y: 5 }, expectedTurn: match.turn });
console.log(match.phase, match.currentPlayer);                      // the device goes to blue
```

```text
pass null
play 0 35
pass 1
```

### What each side may see / それぞれの側に見える情報

A player's view keeps the player's own pieces with their roles and shows the other side's as plain pieces with no role and no id. A spectator's position has no roles at all.

プレイヤーに見える盤面には自分の駒の階級が入り、相手の駒は階級も ID もない駒として表示されます。観戦者向けの盤面には、どちらの駒の階級も入りません。

```ts
import { createHasamiMatch, hasamiRoster, submitHasamiSetup } from "@johnmorrisdotca/gunjin/hasami";
import { acknowledgePass } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { publicPosition, viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const roster = hasamiRoster(7);
const homeRow = (player: 0 | 1) => roster.map((kind, x) => ({ kind, x, y: player === 0 ? 6 : 0 }));
let match = createHasamiMatch({ width: 7, height: 7 });
match = submitHasamiSetup(match, 0, homeRow(0), match.setupStep);
match = acknowledgePass(match, 1, match.turn);
match = submitHasamiSetup(match, 1, homeRow(1), match.setupStep);
match = acknowledgePass(match, 0, match.turn);

const red = viewForPlayer(match, 0).pieces!;
console.log(red.find((piece) => piece.owner === 0 && piece.x === 0)?.kind);  // leader: red knows its own pieces
console.log(red.find((piece) => piece.owner === 1 && piece.x === 0));        // { owner: 1, x: 0, y: 0, kind: null, hidden: true }
console.log(publicPosition(match).pieces![0]);                               // { owner: 0, x: 0, y: 6, hidden: true }: no role at all
```

### Who wins a fight / 戦闘の勝敗

Capture Flag and Gunjin Shogi each export their battle table as a pure function: the attacker's rank, the defender's, and who is removed (`"attacker"`, `"defender"` or `"both"`).

隠し旗取りと軍人将棋は、それぞれ戦闘の勝敗表を純粋関数として公開しています。攻める駒と守る駒の階級を渡すと、どの駒が盤から取り除かれるか（`"attacker"`、`"defender"`、`"both"` のいずれか）が返ります。

```ts
import { strategoCombat } from "@johnmorrisdotca/gunjin/stratego-lite";
import { gunjinCombat } from "@johnmorrisdotca/gunjin/gunjin-shogi";

console.log(strategoCombat("spy", "marshal"));      // attacker: a spy defeats a marshal, but only when it attacks
console.log(strategoCombat("scout", "bomb"));       // defender: a bomb defeats every attacker except a miner
console.log(strategoCombat("miner", "bomb"));       // attacker
console.log(gunjinCombat("engineer", "mine"));      // attacker: an engineer clears a mine
console.log(gunjinCombat("aircraft", "tank"));      // attacker
console.log(gunjinCombat("colonel", "colonel"));    // both: equal pieces remove each other
```

### Draw a board as SVG text / 盤を SVG テキストで描く

`drawGunjinBoard` takes a player's view and returns SVG text, so a board can go in a page, a file, an email or a test. It only ever draws a redacted view: an enemy piece is a disc with no role in it.

`drawGunjinBoard` はプレイヤー向けの表示用データを受け取り、SVG テキストを返します。盤をページ、ファイル、メール、テストに入れられます。描画するのは非公開の情報を除いた盤面だけで、相手の駒には階級が入らず、丸い駒として描かれます。

```ts
import { drawGunjinBoard } from "@johnmorrisdotca/gunjin/draw";
import { createHasamiMatch } from "@johnmorrisdotca/gunjin/hasami";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const view = viewForPlayer(createHasamiMatch({ width: 7, height: 7 }), 0);
const svg = drawGunjinBoard(view, { material: "slate", pieceStyle: "tiles", language: "ja" });
console.log(svg.startsWith("<svg"), svg.includes('role="img"'));    // true true
```

Written to a file, it is a picture anyone can open:

ファイルに書き出すと、誰でも開ける画像になります。

```js
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { drawGunjinBoard } from "@johnmorrisdotca/gunjin/draw";
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const view = viewForPlayer(createMatch("luzhanqi-mini"), 0);
const file = join(tmpdir(), "gunjin-luzhanqi-mini.svg");
writeFileSync(file, drawGunjinBoard(view, { material: "wood" }));
console.log("wrote", file.endsWith(".svg"));
```

## Guides / ガイド

The longer sections are in these guides.

くわしい説明は、次のガイドにあります。

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Match recipes](docs/guides/match-recipes.md)<br>[対局の使用例](docs/guides/ja/match-recipes.md) | Late moves, endings, saved games and a host that keeps the secret.<br>遅れて届いた手、対局の終了、保存、非公開の情報を守るホストの例です。 |
| [Board and display recipes](docs/guides/board-recipes.md)<br>[盤と表示の使用例](docs/guides/ja/board-recipes.md) | Compare the games, find the camps, and use the words, colours and events.<br>ゲームの比較、安全地帯と司令部の位置、表示する言葉、色、対局の変化を知る方法の例です。 |
| [Games and entry points](docs/guides/games-and-entry-points.md)<br>[ゲームとエントリーポイント](docs/guides/ja/games-and-entry-points.md) | The five games, the entry points and the calls to learn first.<br>5つのゲーム、エントリーポイント、まず覚える関数をまとめています。 |
| [Theming and accessibility](docs/guides/theming-and-accessibility.md)<br>[見た目の設定とアクセシビリティ](docs/guides/ja/theming-and-accessibility.md) | Change how the player looks, and see how to use it with a keyboard or a screen reader.<br>プレイヤーの見た目の変え方と、キーボードやスクリーンリーダーでの使い方を説明します。 |
| [Plain HTML and CDNs](docs/guides/html-and-cdn.md)<br>[HTML と CDN](docs/guides/ja/html-and-cdn.md) | One script tag from jsDelivr or unpkg.<br>jsDelivr か unpkg の script タグ1つで使います。 |
| [Vite and webpack](docs/guides/bundlers.md)<br>[Vite と webpack](docs/guides/ja/bundlers.md) | Install it and mount a game in a bundled project.<br>インストールして、バンドラーを使うプロジェクトにゲームを置きます。 |
| [Embed in an iframe](docs/guides/embed-in-an-iframe.md)<br>[iframe で埋め込む](docs/guides/ja/embed-in-an-iframe.md) | A game to play, with no code of your own.<br>コードを書かずに、ページに遊べるゲームを置きます。 |
| [React, Vue, Svelte and Angular](docs/guides/frameworks.md)<br>[React、Vue、Svelte、Angular](docs/guides/ja/frameworks.md) | Mount the player in each framework's component.<br>各フレームワークのコンポーネントに、プレイヤーを置きます。 |
| [TypeScript and Node](docs/guides/typescript-and-node.md)<br>[TypeScript と Node](docs/guides/ja/typescript-and-node.md) | The types, and the rules on a server.<br>型定義と、サーバーでのルールの使い方です。 |

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/gunjin/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/gunjin/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/gunjin/docs/)には、英語と日本語を対にしたガイド、サイト内検索、動作確認済みの使用例があります。[API 一覧](https://johnmorrisdotca.github.io/gunjin/api.html)では、公開している項目ごとのリンク先も残しています。

The [API reference](https://johnmorrisdotca.github.io/gunjin/api.html) lists every export of every entry point with its signature and its doc comment. It is made from the source by `pnpm site`, so it cannot fall behind the code, and the same information is in [docs/API.md](docs/API.md).

[API リファレンス](https://johnmorrisdotca.github.io/gunjin/api.html)には、各エントリーポイントが公開するすべての項目を、シグネチャとドキュメントコメント付きで載せています。`pnpm site` でソースから作るため、コードの変更に追いつかなくなることはありません。[docs/API.md](docs/API.md) にも同じ情報があります。

## Theming / 見た目の設定

The player's look, and how to change it, is in [Theming and accessibility](docs/guides/theming-and-accessibility.md).

プレイヤーの見た目とその変え方は、[見た目の設定とアクセシビリティ](docs/guides/ja/theming-and-accessibility.md)で説明しています。

## Limits / 制限

The browser player is local hotseat, not an online service. Trusted engine
matches contain both sides' hidden ranks; `PlayerView`, `PublicPosition`, and
public replay records redact roles according to each ruleset. Capture Flag
battle history intentionally reveals both combat ranks. The trusted
serialization is for private host storage, not encrypted storage or a
network protocol. This package provides no matchmaking, account system, or
remote transport.

ブラウザープレイヤーは、1台の端末を交代で使うためのもので、オンラインサービスではありません。エンジンの完全な対局データには、双方の非公開の階級が入っています。`PlayerView`、`PublicPosition`、公開棋譜では、ゲームごとのルールに従って階級を隠します。隠し旗取りの戦闘履歴では、戦った両方の駒の階級をあえて公開します。ホスト用の保存形式はホスト内での非公開の保存に使うもので、暗号化された保存方式でも、ネットワークの通信規約でもありません。このパッケージには、対戦相手を探す機能、アカウントの仕組み、離れた端末との通信機能はありません。

## Accessibility / アクセシビリティ

Keyboard and screen reader support is in [Theming and accessibility](docs/guides/theming-and-accessibility.md).

キーボードとスクリーンリーダーへの対応は、[見た目の設定とアクセシビリティ](docs/guides/ja/theming-and-accessibility.md)で説明しています。

## Browser support / 対応ブラウザー

Any current browser with SVG and ES modules: Chrome, Edge, Firefox and Safari, on a phone or a desk. The demo's tests run in Chromium and WebKit at a phone's width and a desk's, on this Mac and in the Linux image CI uses.

SVG と ES モジュールに対応する現行のブラウザーで使えます。スマートフォンでもデスクトップでも、Chrome、Edge、Firefox、Safari が使えます。デモのテストは、この Mac と CI が使う Linux イメージ上で、Chromium と WebKit を使い、スマートフォンとデスクトップの画面幅で実行します。

## Languages / 言語

The player's words are English, Japanese, Simplified Chinese (`"zh"`) and French (`"fr"`), chosen with the `language` option. Every string and piece name is listed beside its English in [docs/strings-ja.md](docs/strings-ja.md), [docs/strings-zh.md](docs/strings-zh.md) and [docs/strings-fr.md](docs/strings-fr.md); corrections are welcome as issues. The demo page's own chooser is English and Japanese.

プレイヤーの表示言語は、`language` オプションで英語、日本語、中国語（簡体字、`"zh"`）、フランス語（`"fr"`）から選べます。すべての表示文言と駒の名前は、[docs/strings-ja.md](docs/strings-ja.md)、[docs/strings-zh.md](docs/strings-zh.md)、[docs/strings-fr.md](docs/strings-fr.md) で英語と対にして載せています。訂正は issue で歓迎します。デモページ自体の言語切り替えでは、英語と日本語を選べます。

## Roadmap / 今後の予定

The package is an engine and a same-device player, and the limits above are meant: no accounts, matchmaking or network transport. Nothing else is promised for a date, and nothing in the engine or the player is known to be missing; ideas are welcome in the [issues](https://github.com/johnmorrisdotca/gunjin/issues).

このパッケージはエンジンと、1台の端末で遊ぶためのプレイヤーです。アカウント、対戦相手を探す機能、ネットワーク通信を提供しないのは意図したものです。このほかに時期を約束した予定はなく、エンジンやプレイヤーに足りないと分かっている機能もありません。アイデアは [issue](https://github.com/johnmorrisdotca/gunjin/issues) で歓迎します。

## Architecture / 仕組み

The five rule modules, shared lifecycle and redacted rendering are explained in the [architecture guide](docs/guides/architecture.md), with the complete source tree and original description preserved there.

[仕組みのガイド](docs/guides/architecture.md)では、5つのルールモジュール、対局の共通の流れ、非公開の情報を除いた描画を説明しています。ソースのディレクトリー構成全体と、もとの説明も載せています。

<a name="the-name"></a>

## The name / 名前について

*Gunjin* (軍人) is Japanese for a soldier or military person, read ぐんじん (*gunjin*). It is
the first word of 軍人将棋 (*gunjin shōgi*), "soldier chess", the hidden-rank Japanese army game that gives the
package its name and one of its five modes. ([Wiktionary: 軍人](https://en.wiktionary.org/wiki/軍人).)

*Gunjin*（軍人）は兵士や軍に属する人を指す日本語です。「ぐんじん」（*gunjin*）と読みます。相手に駒の階級を隠す日本の軍隊を題材にしたゲーム、軍人将棋（*gunjin shōgi*、英語では「soldier chess」）の最初の2文字です。このパッケージの名前は軍人将棋に由来し、軍人将棋は収録する5つのゲームの一つでもあります。（[Wiktionary: 軍人](https://en.wiktionary.org/wiki/軍人)）

## Where it comes from, and where it is used / 由来と利用例

Gunjin Shogi (軍人将棋) is the Japanese hidden-rank army game that names the package, and the other four modes are in the same family of hidden-rank games: Hasami Shogi, Luzhanqi, Salpakan and Stratego. Their rules are common property, and each mode here is written in its own words and called an adaptation wherever it departs from a traditional ruleset. The sources are listed under References in [docs/RULES.md](docs/RULES.md).

パッケージ名のもとになった軍人将棋は、駒の階級を隠す日本の軍隊を題材にしたゲームです。ほかの4つも、挟み将棋、陸戦棋、Salpakan、Stratego をもとにした、同じく階級を隠すゲームです。もとのルールは誰でも使えるもので、ここでは各ゲームのルールを独自の言葉で書き、従来のルールと異なるものはアレンジと呼んでいます。出典は [docs/RULES.md](docs/RULES.md) の References にまとめています。

### Used by / 利用例

Nothing outside the package's own demo is listed yet. Using Gunjin in something? Open an *Add my project* issue and we will add you.

パッケージのデモ以外に、まだ掲載されている利用例はありません。Gunjin を使っているプロジェクトがあれば、*Add my project* の issue を作ってください。利用例に追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Gunjin is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Gunjin は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Gunjin.** All the demos share one header and footer and link to each other.

**このパッケージは Gunjin です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

Use an official Node.js release and pnpm 10.34.10. The gate uses Biome for lint and formatting, strict TypeScript, and Vitest with v8 coverage floors. The floors in `vitest.config.mjs` may only rise.

公式の Node.js リリースと pnpm 10.34.10 を使います。Biome でリントと書式を確認し、TypeScript の厳密な型チェックと、v8 カバレッジの下限を設定した Vitest を実行します。下限は引き上げることだけができます。

```sh
pnpm install
pnpm check          # Biome, types, build, coverage, packed package, presentation and size
pnpm lint           # Biome lint and formatting checks
pnpm test:coverage  # Vitest with coverage floors
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm docs:check       # typecheck and run API and guide examples
pnpm docs:site        # build the docs and local search index
pnpm test:usage     # build and run every way of using the package, as npm packs it
GUNJIN_TEST_PORT=8526 pnpm test:demo  # Playwright behavior, screenshots and axe
GUNJIN_TEST_PORT=8526 pnpm test:demo --grep "matches its screenshot" --update-snapshots
pnpm screenshots:readme  # retake the README's pictures (docs/images) from the built demo, in light and dark
pnpm test:readme    # run every ts and js example in this README against the built package
```

Playwright checks desktop and phone layouts in Chromium and the phone layout in WebKit. Use the Linux Playwright image pinned in `.github/workflows/ci.yml` to compare or update the desktop and phone Chromium screenshots. The axe checks cover the demo, documentation and API index.

Playwright では Chromium でデスクトップとスマートフォン、WebKit でスマートフォンの表示と動作を確認します。Chromium の画像を比較・更新するときは、CI と同じ Linux イメージを使います。デモ、ドキュメント、API 一覧のアクセシビリティは axe で確認します。

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project conventions and checks.

プロジェクトの決まりごとやチェック方法は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。

## Contributing / 貢献

Bug reports and pull requests are welcome in the [issues](https://github.com/johnmorrisdotca/gunjin/issues). Please read
[CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security concern privately,
follow [SECURITY.md](SECURITY.md).

不具合の報告やプルリクエストは [issue](https://github.com/johnmorrisdotca/gunjin/issues) で歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) と[行動規範](CODE_OF_CONDUCT.md)をお読みください。セキュリティ上の問題を非公開で報告するには、[SECURITY.md](SECURITY.md) の手順に従ってください。

## Changes / 変更履歴

Every release is written up in [CHANGELOG.md](./CHANGELOG.md), newest first, in the Keep a Changelog form, with the date of each, and the version follows semantic versioning. The releases are also on the [releases page](https://github.com/johnmorrisdotca/gunjin/releases), each with the tarball that npm publishes.

[CHANGELOG.md](./CHANGELOG.md) には、すべてのリリースを Keep a Changelog 形式で、新しい順に日付とともに載せています。バージョン番号はセマンティックバージョニングに従います。[リリースページ](https://github.com/johnmorrisdotca/gunjin/releases)にも各リリースがあり、それぞれに npm で公開するものと同じ tarball が付いています。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The code, the documentation and the pictures in this README are under the same licence. The five rule sets are written in the package's own words; the traditional games they adapt, and the sources for each, are named in [docs/RULES.md](docs/RULES.md). The package ships no art, sound or data under another licence.

ライセンスは [MIT](./LICENSE) です（© John Morris）。コード、ドキュメント、この README の画像には同じライセンスが適用されます。5つのゲームのルールは、このパッケージ独自の言葉で書いています。もとになった従来のゲームとそれぞれの出典は [docs/RULES.md](docs/RULES.md) に載せています。別のライセンスの画像、音声、データはパッケージに含まれません。
