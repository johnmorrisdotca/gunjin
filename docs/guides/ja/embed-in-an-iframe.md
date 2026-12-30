---
title: iframe で埋め込む
section: how-to
order: 18
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つでゲームを置けます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。1台の端末を2人で使うゲームが1つ表示され、ページのスタイルの影響も受けません。

[デモ](https://johnmorrisdotca.github.io/gunjin/?lang=ja#use)の「導入方法」を開き、「自分のページに入れる」に進みます。ゲーム、盤の素材、駒の形、幅（320、400、480ピクセル）を選びます。隠し挟み将棋では、盤の大きさも 7 × 7 と 9 × 9 から選べます。

「iframe」を選ぶと、プレビューでゲームを試せます。「埋め込みページを開く」を押すと、ゲームだけが表示されます。「コードをコピー」を押して、iframe を自分のページに貼り付けます。ほかのタブでは、HTML、ESモジュール、React、Vue、Angular、Svelte のコードを選べます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Gunjin in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/gunjin/embed.html?game=hidden-hasami&amp;board=9&amp;material=ivory&amp;pieces=ink&amp;lang=en"
  title="Gunjin"
  width="480"
  height="720"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## アドレス

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `game` | `hidden-hasami`, `luzhanqi-mini`, `salpakan`, `stratego-lite`, `gunjin-shogi` | `hidden-hasami` |
| `board` | `7`、`9`（隠し挟み将棋のみ） | `9` |
| `material` | `ivory`, `wood`, `slate` | `ivory` |
| `pieces` | `ink`, `tiles` | `ink` |
| `lang` | `en`, `ja`, `zh`, `fr` | `en` |
| `theme` | `light`, `dark` | 端末の設定 |

## 注意

- フレームには `title` と大きさを指定してください。盤が大きいほど高さが必要で、入りきらない部分はフレームの中でスクロールします。
- フレームは何も保存せず、ほかのサイトから何も読み込みません。
