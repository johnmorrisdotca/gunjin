---
title: ゲームと API の一覧
section: explanation
order: 14
description: 5つのゲーム、エントリーポイント、まず覚える関数をまとめています。
---

## 5つのゲーム

5つのゲームは、対局の流れ（`setup`、`pass`、`play`、`finished`）、表示用データ、棋譜の形式が共通で、盤と駒、勝ち方が異なります。詳しいルールと、従来のゲームと異なる点は [docs/RULES.md](../../RULES.md) にあります。

| ゲーム | モードキー | 盤 | 片側の駒 | 勝ち方 |
| --- | --- | --- | --- | --- |
| Hidden Hasami | `hidden-hasami` | 7×7または9×9 | 指揮官1枚と護衛6枚または8枚で、動き方はすべて同じです。 | 指揮官を取るか、相手の駒を残り1枚にするか、相手にルール上可能な手がなくなると勝ちです。 |
| Luzhanqi Mini | `luzhanqi-mini` | 7×8で、安全地帯が4か所、司令部が両側に2か所ずつあります。 | 14枚です。司令官1枚、将校2枚、兵士3枚、工兵3枚、爆弾2枚、地雷2枚、軍旗1枚です。 | 軍旗を取るか、相手に動ける駒がなくなると勝ちです。 |
| Salpakan Classic | `salpakan` | 9×8 | 21枚です。五つ星から少尉までの駒と、軍曹1枚、兵6枚、スパイ2枚、軍旗1枚です。 | 相手の軍旗を取るか、自分の軍旗を敵陣の最奥まで進めて、相手の次の一手を耐え抜くと勝ちです。 |
| Hidden Capture Flag | `stratego-lite` | 10×10で、2×2の湖が二つあります。 | 元のゲームと同じ40枚です。元帥から軍旗までの駒があり、爆弾は6枚です。 | 軍旗を取るか、相手に指せる手がなくなると勝ちです。 |
| Gunjin Shogi · Club Rules | `gunjin-shogi` | 9×9で、司令部が4か所あります。 | 大将から軍旗までの31枚で、飛行機、戦車、工兵、地雷も含みます。 | 軍旗を取るか、司令部に入れる駒を司令部に進めると勝ちです。 |

隠す情報もゲームによって異なります。4つのゲームでは、戦闘で相手に伝わるのは結果だけです。隠し旗取りでは、従来のゲームと同じように、戦闘した両方の駒の階級が公開記録に載ります。それ以外の情報は公開されません。

### エントリーポイント

機能ごとにエントリーポイントが分かれているので、ページは使う機能だけを読み込めます。

| 読み込み先 | 用途 |
| --- | --- |
| `@johnmorrisdotca/gunjin` | 非公開の情報を除いた表示用データ、公開棋譜、共通の型、描画やスタイルの機能を公開します。 |
| `@johnmorrisdotca/gunjin/hasami` | 隠し挟み将棋の対局の作成、駒一覧、配置、移動を扱います。 |
| `@johnmorrisdotca/gunjin/luzhanqi-mini` | 陸戦棋ミニの対局の作成、駒一覧、配置、移動を扱います。 |
| `@johnmorrisdotca/gunjin/salpakan` | サルパカン・クラシックの対局の作成、駒一覧、配置、移動を扱います。 |
| `@johnmorrisdotca/gunjin/stratego-lite` | 隠し旗取りのエントリーポイントです。共通の対局関数、投了と引き分けの関数、このゲームのルールと戦闘の勝敗表を提供します。 |
| `@johnmorrisdotca/gunjin/gunjin-shogi` | 軍人将棋のエントリーポイントです。共通の対局関数、投了と引き分けの関数、このゲームのルールと戦闘の勝敗表を提供します。 |
| `@johnmorrisdotca/gunjin/trusted` | 信頼できるホスト側のコードで、完全な対局データを保存用の形式に変換したり元に戻したりする `encodeTrustedMatch` と `decodeTrustedMatch` です。 |
| `@johnmorrisdotca/gunjin/views` | 非公開の情報を除いたプレイヤーや観戦者向けの表示用データ、ルール上移動できるマスの座標、盤の地形（安全地帯、司令部、湖）を扱います。 |
| `@johnmorrisdotca/gunjin/draw` | 盤を SVG で描きます。 |
| `@johnmorrisdotca/gunjin/play` | 端末を受け渡しながら遊べるブラウザープレイヤーです。 |

**共通の対局関数**である `createMatch(mode, size?)`、`rosterForSetup`、`submitSetup`、`acknowledgePass`、`playMove` は、どのゲームの対局にも使えます。`/stratego-lite` と `/gunjin-shogi` から公開しています。残りの3ゲームには、対局を作り、駒一覧を取得し、配置を確定して、移動を反映する専用のエントリーポイントがあります。端末を受け取ったことの確認には、前述の二つのエントリーポイントの `acknowledgePass` を使います。駒を取る決着を待たずに対局を終えるための関数 `offerDraw`、`acceptDraw`、`declineDraw`、`resignMatch` も、どのゲームにも使え、同じ二つのエントリーポイントから公開しています（[投了や合意で対局を終える](match-recipes.md#投了や合意で対局を終える)を参照してください）。

### まず覚える関数

| 関数 | 役割 |
| --- | --- |
| `createHasamiMatch(size?)`, `createLuzhanqiMiniMatch()`, `createSalpakanMatch()` | ゲームごとに対局を作ります。 |
| `createMatch(mode, size?)` | 共通のエントリーポイントから、対応しているどのゲームの対局でも作れます。 |
| `rosterForSetup(match, player)` とゲームごとの駒一覧を返す関数 | 現在のプレイヤーの駒一覧を取得します。 |
| `submitSetup(match, player, placements, expectedSetupStep)` | 非公開の配置を検証し、元の対局データを書き換えずに確定します。 |
| `playMove(match, player, { from, to, expectedTurn })` | 移動がルールに合うかを確かめ、元の対局データを書き換えずに反映します。 |
| `resignMatch(match, player, expectedTurn)`, `offerDraw`, `acceptDraw`, `declineDraw` | 投了や合意で対局を終えます。 |
| `viewForPlayer(match, player)`, `publicPosition(match)` | 見せてはいけない階級を除いた表示用データを返します。 |
| `publicReplay(match)`, `encodePublicReplay(match)`, `decodePublicReplay(json)` | 非公開の階級を含まない棋譜を作り、保存用の形式に変換し、検証します。 |
| `drawGunjinBoard(view, options?)`, `mountGunjin(element, match, options?)` | SVG を描くか、同じ端末で遊ぶためのプレイヤーを要素に取り付けます。 |

完全な対局データを作成・変更する関数は、信頼できるホスト側のコードで呼び出してください。完全な `AuthoritativeMatch` やホスト用の保存データを対戦相手に送ってはいけません。ブラウザープレイヤーは、1台の端末を交代で使って気軽に遊ぶためのものです。ブラウザーのプロセスにアクセスできる人は、メモリーの中身を調べられます。
