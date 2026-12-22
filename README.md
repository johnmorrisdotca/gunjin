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
  <a href="https://johnmorrisdotca.github.io/gunjin/docs/api/main/index.html"><img alt="15.1 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-15.1%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/gunjin#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/gunjin/"><strong>Play the demo →</strong></a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/gunjin/api.html">API reference</a> · <a href="docs/RULES.md">Rules and adaptations</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/gunjin/"><strong>デモで遊ぶ →</strong></a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/gunjin/docs/guides/getting-started.html">はじめに</a> · <a href="https://johnmorrisdotca.github.io/gunjin/api.html">API リファレンス</a> · <a href="docs/RULES.md">ルールとその変更点</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/gunjin/main/docs/images/hero-desk-light.webp" alt="The demo on a desk: Gunjin's header with its language chooser, five cloth patches and the Help switch, the settings row (game, board size, language, board material, piece style and New game), then a 7×7 Hidden Hasami board on green felt with blue's seven plain discs along the top, the line 'Move one piece. Opponent ranks stay hidden.' above it, and red to move" width="600">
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

Gunjin is two things, each usable without the other: **the engine** (matches, setups, moves, views and replays, as pure functions over plain values) and **the player** (an SVG board and a pass-the-device screen, in one call). The table under [API](#entry-points--エントリーポイント) says which entry holds which.

Gunjin の**エンジン**と**プレイヤー**は、それぞれ単独で使えます。エンジンは、対局、配置、移動、表示用データ、棋譜を、通常の値を扱う純粋関数で処理します。プレイヤーは、一度の呼び出しで SVG の盤と端末の受け渡し画面を表示します。どのエントリーポイントに何があるかは、[API](#entry-points--エントリーポイント)の表で確認できます。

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

どの例もそれだけで完結していて、コピーすればそのまま動きます。ビルド済みのパッケージを使って CI で実際に動作を確かめています（`pnpm test:readme`）。出力がある場合は例の下に載せています。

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

### A move that is late is refused / 遅れて届いた手は受け付けない

A move names the turn it was made for, so a request that arrives twice, or after the other side has moved, does not change the match. The same goes for a setup (`expectedSetupStep`) and a handoff.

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

### End a match by resigning or by agreement / 投了や合意で対局を終える

A match need not end on the board. The side to move may resign, which is public and gives the match to the other side, or offer a draw. An offer passes the device to the other side, behind the cover like any handoff, and that side accepts it, declines it or simply moves, which declines it. Every call names the turn it was made for, and a call by the wrong side, for a stale turn or outside play throws a `RangeError` and changes nothing. The four calls take a match of any mode and are exported by `/gunjin-shogi` and `/stratego-lite`.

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

### Save the game for a host, and for everybody / ホスト用と公開用の記録を保存する

Two records are kept, and they are not alike. The **trusted** record holds both sides' ranks, and is only for the code that runs the match. The **public replay** holds no rank the rules keep hidden, and can be shown to anybody; it cannot resume a match.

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

### The five games, side by side / 5つのゲームを比べる

Every mode makes a match the same way, and the generic calls (`createMatch(mode)`, `rosterForSetup(match, player)`) take any of them.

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

### Where the camps and headquarters are / 安全地帯と司令部の位置

Three modes mark squares on the board: Luzhanqi Mini has camps and headquarters, Gunjin Shogi has headquarters, and Hidden Capture Flag has two 2×2 lakes that no piece may enter or cross. They are public, so `boardFeatures` needs no match, and `drawGunjinBoard` and the player draw them for you.

3つのゲームには、盤上に特別なマスがあります。陸戦棋ミニには安全地帯と司令部、軍人将棋には司令部、隠し旗取りには駒が入ることも通り抜けることもできない2×2の湖が二つあります。これらは公開情報なので、`boardFeatures` に対局データを渡す必要はありません。`drawGunjinBoard` とプレイヤーはこれらのマスも描きます。

```ts
import { boardFeatures } from "@johnmorrisdotca/gunjin/views";

const luzhanqi = boardFeatures("luzhanqi-mini", 7, 8);
console.log(luzhanqi.camps.length, luzhanqi.headquarters.length);   // 4 4
console.log(boardFeatures("gunjin-shogi", 9, 9).headquarters);      // four headquarters, two on each back row
console.log(boardFeatures("stratego-lite", 10, 10).lakes.length);   // 8 squares: two lakes of four
console.log(boardFeatures("salpakan", 9, 8));                       // { camps: [], headquarters: [], lakes: [] }
```

### A host that keeps the secret / 非公開の情報を守るホスト

This is the shape of a server route or a worker that runs matches for two devices: it keeps the trusted record, applies each request through the engine, and answers with the one player's own view. After a move the board stays covered, for both sides, until the other player says the device has arrived.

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

### Words in four languages / 4つの言語の表示文言

Names, roles and the words of the player come in English, Japanese, Simplified Chinese and French, and are plain functions, so a screen of your own can use them.

名前、駒の階級、プレイヤーの表示文言は、英語、日本語、中国語（簡体字）、フランス語に対応しています。通常の関数で取り出せるので、独自の画面でも使えます。

```ts
import { modeName, playerName, roleName, words } from "@johnmorrisdotca/gunjin";

console.log(modeName("ja", "gunjin-shogi"));        // 軍人将棋・将棋部ルール
console.log(roleName("en", "lieutenant-colonel"));  // the piece's name, for a label
console.log(playerName("ja", 1));                   // the second side's name
console.log(words("en").title, "/", words("ja").title);
```

### Take the board's colours from the page / ページの色を取り入れる

The player's text, buttons and handoff panel take their colours from the page's `--kz-ink` and `--kz-paper` custom properties when the page sets them, so one rule on a parent changes both. The board's material is an option instead (`ivory`, `wood`, `slate`).

ページでカスタムプロパティ `--kz-ink` と `--kz-paper` を設定すると、プレイヤーの文字、ボタン、受け渡し画面にその色が反映されます。親要素に一つのルールを書けば、両方の色が変わります。盤の素材はオプション（`ivory`、`wood`、`slate`）で指定します。

```css
#game {
  --kz-ink: #1f2320;
  --kz-paper: #fbf8f1;
}
```

### Watch the match from the page / ページから対局の変化を知る

`onChange` hands over the public position after each change and `onFinish` the result. Neither carries a role, so both are safe to send to a server or a spectator's screen.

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

## The five games / 5つのゲーム

All five share one match lifecycle (`setup`, `pass`, `play`, `finished`), one view and one replay, and differ in their boards, their pieces and how a side wins. The full rules, with the places each one departs from a traditional game, are in [docs/RULES.md](docs/RULES.md).

5つのゲームは、対局の流れ（`setup`、`pass`、`play`、`finished`）、表示用データ、棋譜の形式が共通で、盤と駒、勝ち方が異なります。詳しいルールと、従来のゲームと異なる点は [docs/RULES.md](docs/RULES.md) にあります。

| Game / ゲーム | Mode key / モードキー | Board / 盤 | A side's pieces / 片側の駒 | How a side wins / 勝ち方 |
| --- | --- | --- | --- | --- |
| Hidden Hasami | `hidden-hasami` | 7×7 or 9×9<br>7×7または9×9 | one leader and six or eight guards, all moving alike<br>指揮官1枚と護衛6枚または8枚で、動き方はすべて同じです。 | capture the leader, leave the other side one stone or no legal move<br>指揮官を取るか、相手の駒を残り1枚にするか、相手にルール上可能な手がなくなると勝ちです。 |
| Luzhanqi Mini | `luzhanqi-mini` | 7×8, with four camps and two headquarters a side<br>7×8で、安全地帯が4か所、司令部が両側に2か所ずつあります。 | 14: commander, two officers, three soldiers, three engineers, two bombs, two mines, a flag<br>14枚です。司令官1枚、将校2枚、兵士3枚、工兵3枚、爆弾2枚、地雷2枚、軍旗1枚です。 | capture the flag, or leave the opponent no mobile piece<br>軍旗を取るか、相手に動ける駒がなくなると勝ちです。 |
| Salpakan Classic | `salpakan` | 9×8 | 21: from five stars to second lieutenant, a sergeant, six privates, two spies and a flag<br>21枚です。五つ星から少尉までの駒と、軍曹1枚、兵6枚、スパイ2枚、軍旗1枚です。 | capture the flag, or carry your own flag to the far row and survive the reply<br>相手の軍旗を取るか、自分の軍旗を敵陣の最奥まで進めて、相手の次の一手を耐え抜くと勝ちです。 |
| Hidden Capture Flag | `stratego-lite` | 10×10, with two 2×2 lakes<br>10×10で、2×2の湖が二つあります。 | 40: the original roster, marshal to flag, with six bombs<br>元のゲームと同じ40枚です。元帥から軍旗までの駒があり、爆弾は6枚です。 | take the flag, or leave the opponent no move<br>軍旗を取るか、相手に指せる手がなくなると勝ちです。 |
| Gunjin Shogi · Club Rules | `gunjin-shogi` | 9×9, with four headquarters<br>9×9で、司令部が4か所あります。 | 31: general to flag, with aircraft, tanks, engineers and mines<br>大将から軍旗までの31枚で、飛行機、戦車、工兵、地雷も含みます。 | capture the flag, or enter a headquarters with a piece that may<br>軍旗を取るか、司令部に入れる駒を司令部に進めると勝ちです。 |

What is hidden differs too. In four of the games a battle tells the other side nothing but the result. In Hidden Capture Flag a battle reveals both ranks in the public record, the way the traditional game does, and nothing else is revealed.

隠す情報もゲームによって異なります。4つのゲームでは、戦闘で相手に伝わるのは結果だけです。隠し旗取りでは、従来のゲームと同じように、戦闘した両方の駒の階級が公開記録に載ります。それ以外の情報は公開されません。

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/gunjin/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/gunjin/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/gunjin/docs/)には、英語と日本語を対にしたガイド、サイト内検索、動作確認済みの使用例があります。[API 一覧](https://johnmorrisdotca.github.io/gunjin/api.html)では、公開項目へのアンカーが保たれています。

The [API reference](https://johnmorrisdotca.github.io/gunjin/api.html) lists every export of every entry point with its signature and its doc comment. It is made from the source by `pnpm site`, so it cannot fall behind the code, and the same information is in [docs/API.md](docs/API.md).

[API リファレンス](https://johnmorrisdotca.github.io/gunjin/api.html)には、各エントリーポイントが公開するすべての項目を、シグネチャとドキュメントコメント付きで載せています。`pnpm site` でソースから作るため、コードの変更に追いつかなくなることはありません。[docs/API.md](docs/API.md) にも同じ情報があります。

### Entry points / エントリーポイント

Each concern is an entry of its own, so a page loads only what it uses.

機能ごとにエントリーポイントが分かれているので、ページは使う機能だけを読み込めます。

| Import / 読み込み先 | Use / 用途 |
| --- | --- |
| `@johnmorrisdotca/gunjin` | Redacted views, public replay, shared types, drawing and styling exports<br>非公開の情報を除いた表示用データ、公開棋譜、共通の型、描画やスタイルの機能を公開します。 |
| `@johnmorrisdotca/gunjin/hasami` | Hidden Hasami match creation, roster, setup and moves<br>隠し挟み将棋の対局の作成、駒一覧、配置、移動を扱います。 |
| `@johnmorrisdotca/gunjin/luzhanqi-mini` | Luzhanqi Mini match creation, roster, setup and moves<br>陸戦棋ミニの対局の作成、駒一覧、配置、移動を扱います。 |
| `@johnmorrisdotca/gunjin/salpakan` | Salpakan Classic match creation, roster, setup and moves<br>サルパカン・クラシックの対局の作成、駒一覧、配置、移動を扱います。 |
| `@johnmorrisdotca/gunjin/stratego-lite` | Hidden Capture Flag: the generic match calls, resigning and draws, its rules and its battle table<br>隠し旗取りのエントリーポイントです。共通の対局関数、投了と引き分けの関数、このゲームのルールと戦闘の勝敗表を提供します。 |
| `@johnmorrisdotca/gunjin/gunjin-shogi` | Gunjin Shogi: the generic match calls, resigning and draws, its rules and its battle table<br>軍人将棋のエントリーポイントです。共通の対局関数、投了と引き分けの関数、このゲームのルールと戦闘の勝敗表を提供します。 |
| `@johnmorrisdotca/gunjin/trusted` | Full-match serialization for trusted host code: `encodeTrustedMatch` and `decodeTrustedMatch`<br>信頼できるホスト側のコードで、完全な対局データを保存用の形式に変換したり元に戻したりする `encodeTrustedMatch` と `decodeTrustedMatch` です。 |
| `@johnmorrisdotca/gunjin/views` | Player and spectator redaction, legal move coordinates, board features (camps, headquarters, lakes)<br>非公開の情報を除いたプレイヤーや観戦者向けの表示用データ、ルール上移動できるマスの座標、盤の地形（安全地帯、司令部、湖）を扱います。 |
| `@johnmorrisdotca/gunjin/draw` | SVG board drawing<br>盤を SVG で描きます。 |
| `@johnmorrisdotca/gunjin/play` | Pass-the-device browser player<br>端末を受け渡しながら遊べるブラウザープレイヤーです。 |

The **generic match calls**, `createMatch(mode, size?)`, `rosterForSetup`, `submitSetup`, `acknowledgePass` and `playMove`, take a match of any mode, and are exported by `/stratego-lite` and `/gunjin-shogi`. The other three modes have entries of their own for creating a match, dealing its roster, taking a setup and applying a move, and use those two entries' `acknowledgePass` to take the handoff. The calls that end a match without a capture, `offerDraw`, `acceptDraw`, `declineDraw` and `resignMatch`, take a match of any mode and are exported by the same two entries (see [End a match by resigning or by agreement](#end-a-match-by-resigning-or-by-agreement--投了や合意で対局を終える)).

**共通の対局関数**である `createMatch(mode, size?)`、`rosterForSetup`、`submitSetup`、`acknowledgePass`、`playMove` は、どのゲームの対局にも使えます。`/stratego-lite` と `/gunjin-shogi` から公開しています。残りの3ゲームには、対局を作り、駒一覧を取得し、配置を確定して、移動を反映する専用のエントリーポイントがあります。端末を受け取ったことの確認には、前述の二つのエントリーポイントの `acknowledgePass` を使います。駒を取る決着を待たずに対局を終えるための関数 `offerDraw`、`acceptDraw`、`declineDraw`、`resignMatch` も、どのゲームにも使え、同じ二つのエントリーポイントから公開しています（[投了や合意で対局を終える](#end-a-match-by-resigning-or-by-agreement--投了や合意で対局を終える)を参照してください）。

### The calls to learn first / まず覚える関数

| Function / 関数 | Purpose / 役割 |
| --- | --- |
| `createHasamiMatch(size?)`, `createLuzhanqiMiniMatch()`, `createSalpakanMatch()` | Create mode-specific matches<br>ゲームごとに対局を作ります。 |
| `createMatch(mode, size?)` | Create any supported match from the generic entry points<br>共通のエントリーポイントから、対応しているどのゲームの対局でも作れます。 |
| `rosterForSetup(match, player)` and mode roster functions<br>`rosterForSetup(match, player)` とゲームごとの駒一覧を返す関数 | Read the current player's piece roster<br>現在のプレイヤーの駒一覧を取得します。 |
| `submitSetup(match, player, placements, expectedSetupStep)` | Validate and submit a private setup immutably<br>非公開の配置を検証し、元の対局データを書き換えずに確定します。 |
| `playMove(match, player, { from, to, expectedTurn })` | Validate and apply a move immutably<br>移動がルールに合うかを確かめ、元の対局データを書き換えずに反映します。 |
| `resignMatch(match, player, expectedTurn)`, `offerDraw`, `acceptDraw`, `declineDraw` | End a match by resignation, or by agreement<br>投了や合意で対局を終えます。 |
| `viewForPlayer(match, player)`, `publicPosition(match)` | Return role-redacted views<br>見せてはいけない階級を除いた表示用データを返します。 |
| `publicReplay(match)`, `encodePublicReplay(match)`, `decodePublicReplay(json)` | Create, encode, and validate role-safe replay records<br>非公開の階級を含まない棋譜を作り、保存用の形式に変換し、検証します。 |
| `drawGunjinBoard(view, options?)`, `mountGunjin(element, match, options?)` | Draw SVG or mount the local player<br>SVG を描くか、同じ端末で遊ぶためのプレイヤーを要素に取り付けます。 |

Calls that make or change a full match belong in trusted host code. Never
send a full `AuthoritativeMatch` or trusted serialization to an opponent.
The local browser player is intended for casual, same-device hotseat play;
a person with access to the browser process can inspect its memory.

完全な対局データを作成・変更する関数は、信頼できるホスト側のコードで呼び出してください。完全な `AuthoritativeMatch` やホスト用の保存データを対戦相手に送ってはいけません。ブラウザープレイヤーは、1台の端末を交代で使って気軽に遊ぶためのものです。ブラウザーのプロセスにアクセスできる人は、メモリーの中身を調べられます。

## Theming / 見た目の設定

`mountGunjin(element, match, options?)` accepts:

`mountGunjin(element, match, options?)` には次のオプションを渡せます。

| Option / オプション | Values / 値 | Purpose / 役割 |
| --- | --- | --- |
| `language` | `"en"`, `"ja"`, `"zh"` | Interface language<br>画面に表示する言語を選びます。 |
| `material` | `"ivory"`, `"wood"`, `"slate"` | Board palette<br>盤の配色を選びます。 |
| `pieceStyle` | `"ink"`, `"tiles"` | Circular or square piece marks<br>駒の印を丸型か四角型から選びます。 |
| `onChange` | `(position: PublicPosition) => void` | Receive redacted public position updates<br>非公開の情報を除いた公開盤面の更新を受け取ります。 |
| `onFinish` | `(result: { winner: Player \| null; reason: string }) => void` | Receive a finished result<br>対局が終わったときに結果を受け取ります。 |

The returned handle provides `view()`, `replay()`, `set(options)`, and
`destroy()`. `drawGunjinBoard(view, options?)` returns SVG text and accepts
`language`, `material`, `pieceStyle`, `selected`, `targets`, and setup `draft`
options. See [docs/API.md](docs/API.md) for the typed details.

返されたハンドルでは、`view()`、`replay()`、`set(options)`、`destroy()` が使えます。`drawGunjinBoard(view, options?)` は SVG テキストを返し、`language`、`material`、`pieceStyle`、`selected`、`targets`、配置用の `draft` をオプションとして受け取ります。型の詳細は [docs/API.md](docs/API.md) を参照してください。

The player's own styles are scoped under the `.gj-root` class; its text, buttons and handoff panel take
their colours from the page's `--kz-ink` and `--kz-paper` custom properties when the page
sets them, so one line of CSS on a parent changes both.

プレイヤーのスタイルは `.gj-root` クラスの内側だけに適用されます。ページでカスタムプロパティ `--kz-ink` と `--kz-paper` を設定すると、プレイヤーの文字、ボタン、受け渡し画面にその色が反映されます。親要素に CSS を1行書けば、両方の色が変わります。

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

What the package does, and where it stops.

このパッケージが対応していることと、対応の範囲を紹介します。

- **Every square is a button**, so the board can be played without a pointer: Tab reaches the board, the arrow keys move from square to square, and Enter or Space chooses a piece and then its destination. The board's label says so, and each square says its piece's role (or "Opponent piece" for a hidden one) and, when it is a possible destination, that it is one to choose.
  **すべてのマスがボタン**なので、ポインターなしで遊べます。Tab で盤に移り、矢印キーでマスを移動し、Enter または Space で駒と移動先を順に選びます。盤のラベルにはこの操作方法があり、各マスのラベルは駒の階級（階級を隠す駒は「相手の駒」）や、移動先として選べるかどうかを伝えます。
- **The game's state is announced.** The line above the board (whose turn it is, what to do next, how the game ended) is a live status, so a change in it is spoken without moving focus.
  **対局状況を読み上げます。** 盤の上の行（誰の手番か、次に何をするか、対局がどう終わったか）はライブ領域になっていて、フォーカスを移さなくても変更が読み上げられます。
- **Focus is visible**: the square that has focus has a 3 px gold outline (`#c4972e`).
  **フォーカスが見えます。** フォーカスがあるマスは、幅3 pxの金色（`#c4972e`）の枠で囲まれます。
- **Buttons are at least 2.75 rem high**, and the board and its squares scale with the page, so they can be pressed on a phone.
  **ボタンは高さが2.75 rem以上あります。** 盤やマスの大きさはページに合わせて変わるので、スマートフォンでも押せます。
- **Colour is not the only mark.** The two sides are told apart by colour (red and blue) and by their marks: a side's own pieces carry letters or kanji for their role, the other side's are plain discs. A disc is never a role in disguise.
  **色に加えて印でも見分けられます。** 両者の駒は、赤と青の色や駒の印で区別できます。自分の駒には階級を示す英字や漢字があり、相手の駒は印のない丸い駒です。印のない丸い駒は、特定の階級を示しません。
- **Nothing moves by itself**: there is no animation and no timer, so a reduced-motion setting changes nothing.
  **画面上で勝手に動くものはありません。** アニメーションもタイマーもないため、動きを減らす設定にしても変わりません。
- **Privacy is part of it.** The handoff screen names the player the device goes to and hides the board until that player presses the button, so a person who is looking over a shoulder sees nothing they should not.
  **非公開の情報を守ります。** 受け渡し画面には端末を渡す相手の名前が出ます。そのプレイヤーがボタンを押すまで盤は隠れるので、肩越しに画面を見ても、見てはいけない情報は見えません。
- **Not yet.** The handoff panel is a plain panel, not a dialog, so a screen reader is not told that it has appeared. Contrast between a piece's letters and its disc has not been measured on the three materials. Corrections are welcome as [issues](https://github.com/johnmorrisdotca/gunjin/issues).
  **まだ対応していない点もあります。** 受け渡し画面は通常のパネルなので、ダイアログのように表示されたことをスクリーンリーダーに知らせる機能はありません。3種類の盤の素材で、駒の文字と丸い駒の地色のコントラストはまだ測っていません。訂正は [issue](https://github.com/johnmorrisdotca/gunjin/issues) で歓迎します。

## Browser support / 対応ブラウザー

Any current browser with SVG and ES modules: Chrome, Edge, Firefox and Safari, on a phone or a desk. The demo's tests run in Chromium and WebKit at a phone's width and a desk's, on this Mac and in the Linux image CI uses.

SVG と ES モジュールに対応する現行のブラウザーで使えます。スマートフォンでもデスクトップでも、Chrome、Edge、Firefox、Safari が使えます。デモのテストは、この Mac と CI が使う Linux イメージ上で、Chromium と WebKit を使い、スマートフォンとデスクトップの画面幅で実行します。

## Languages / 言語

The player's words are English, Japanese, Simplified Chinese (`"zh"`) and French (`"fr"`), chosen with the `language` option. Every string and piece name is listed beside its English in [docs/strings-ja.md](docs/strings-ja.md), [docs/strings-zh.md](docs/strings-zh.md) and [docs/strings-fr.md](docs/strings-fr.md); corrections are welcome as issues. The demo page's own chooser is English and Japanese.

プレイヤーの表示言語は、`language` オプションで英語、日本語、中国語（簡体字、`"zh"`）、フランス語（`"fr"`）から選べます。すべての表示文言と駒の名前は、[docs/strings-ja.md](docs/strings-ja.md)、[docs/strings-zh.md](docs/strings-zh.md)、[docs/strings-fr.md](docs/strings-fr.md) で英語と対にして載せています。訂正は issue で歓迎します。デモページ自体の言語切り替えでは、英語と日本語を選べます。

## Roadmap / 今後の予定

The package is an engine and a same-device player, and the limits above are meant: no accounts, matchmaking or network transport. Nothing else is promised for a date, and nothing in the engine or the player is known to be missing; ideas are welcome in the [issues](https://github.com/johnmorrisdotca/gunjin/issues).

このパッケージはエンジンと、1台の端末で遊ぶためのプレイヤーです。アカウント、対戦相手を探す機能、ネットワーク通信を提供しないのは意図したものです。ほかの機能の提供日を約束しておらず、エンジンやプレイヤーに足りないと分かっている機能もありません。アイデアは [issue](https://github.com/johnmorrisdotca/gunjin/issues) で歓迎します。

## Architecture / 仕組み

The five rule modules, shared lifecycle and redacted rendering are explained in the [architecture guide](docs/guides/architecture.md), with the complete source tree and original description preserved there.

[仕組みのガイド](docs/guides/architecture.md)では、5つのルールモジュール、対局の共通の流れ、非公開の情報を除いた描画を説明しています。ソースのディレクトリー構成全体と元の説明も、そこに残しています。

<a name="the-name"></a>

## The name / 名前について

*Gunjin* (軍人) is Japanese for a soldier or military person, read ぐんじん, said in three beats, *gun-ji-n*. It is
the first word of 軍人将棋 (*gunjin shōgi*), "soldier chess", the hidden-rank Japanese army game that gives the
package its name and one of its five modes. ([Wiktionary: 軍人](https://en.wiktionary.org/wiki/軍人).)

*Gunjin*（軍人）は兵士や軍に属する人を指す日本語です。「ぐんじん」と読み、*gun-ji-n* の3拍で発音します。相手に駒の階級を隠す日本の軍隊を題材にしたゲーム、軍人将棋（*gunjin shōgi*、英語では「soldier chess」）の最初の言葉です。このパッケージの名前は軍人将棋に由来し、軍人将棋は収録する5つのゲームの一つでもあります。（[Wiktionary: 軍人](https://en.wiktionary.org/wiki/軍人)）

## Where it comes from, and where it is used / 由来と利用例

Gunjin Shogi (軍人将棋) is the Japanese hidden-rank army game that names the package, and the other four modes are in the same family of hidden-rank games: Hasami Shogi, Luzhanqi, Salpakan and Stratego. Their rules are common property, and each mode here is written in its own words and called an adaptation wherever it departs from a traditional ruleset. The sources are listed under References in [docs/RULES.md](docs/RULES.md).

パッケージ名のもとになった軍人将棋は、駒の階級を隠す日本の軍隊を題材にしたゲームです。ほかの4つも、挟み将棋、陸戦棋、Salpakan、Stratego をもとにした、同じく階級を隠すゲームです。もとのルールはみんなのもので、ここでは各ゲームのルールを独自の言葉で書き、従来のルールと異なるものはアレンジと呼んでいます。出典は [docs/RULES.md](docs/RULES.md) の References にまとめています。

### Used by / 利用例

Nothing outside the package's own demo is listed yet. Using Gunjin in something? Open an *Add my project* issue and we will add you.

パッケージのデモ以外に、まだ掲載されている利用例はありません。Gunjin を使っているプロジェクトがあれば、*Add my project* の issue を作ってください。利用例に追加します。

### The family / ファミリー

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Gunjin is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Gunjin.** The demos of all thirty-two share one header and footer, so each links the rest.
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

[CHANGELOG.md](./CHANGELOG.md) には、すべてのリリースを Keep a Changelog 形式で、新しい順に日付とともに載せています。バージョン番号はセマンティックバージョニングに従います。[リリースページ](https://github.com/johnmorrisdotca/gunjin/releases)にも各リリースがあり、それぞれにパッケージレジストリーで公開される tarball が付いています。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The code, the documentation and the pictures in this README are under the same licence. The five rule sets are written in the package's own words; the traditional games they adapt, and the sources for each, are named in [docs/RULES.md](docs/RULES.md). The package ships no art, sound or data under another licence.

ライセンスは [MIT](./LICENSE) です。著作権者は上記のとおりです。コード、ドキュメント、この README の画像には同じライセンスが適用されます。5つのゲームのルールは、このパッケージ独自の言葉で書いています。もとになった従来のゲームとそれぞれの出典は [docs/RULES.md](docs/RULES.md) に載せています。別のライセンスの画像、音声、データはパッケージに含まれません。
