---
title: iframe で埋め込む
section: how-to
order: 18
description: スクリプトを実行できないページにも、埋め込みページの iframe でゲームを置けます。
---

埋め込みページの iframe なら、自分でコードを書く必要はありません。一台の端末を二人で使うゲームが一つ入り、ページのスタイルとは分かれています。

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
