---
title: HTML と CDN
section: how-to
order: 16
description: jsDelivr か unpkg の script タグ1つで、ビルドなしのページにゲームを置きます。
---

ビルドは要りません。モジュールの script タグ1つで CDN からパッケージを読み込み、プレイヤーを置きます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Gunjin from jsDelivr</title>
  </head>
  <body>
<div id="gunjin" style="max-width: 480px"></div>
<script type="module">
  import { createMatch } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/gunjin@0/dist/gunjin-shogi.js";
  import { mountGunjin } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/gunjin@0/dist/play.js";

  mountGunjin(document.querySelector("#gunjin"), createMatch("hidden-hasami", { width: 9, height: 9 }), {
    language: "en",
    material: "ivory",
    pieceStyle: "ink",
  });
</script>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Gunjin from unpkg</title>
  </head>
  <body>
<div id="gunjin" style="max-width: 480px"></div>
<script type="module">
  import { createMatch } from "https://unpkg.com/@johnmorrisdotca/gunjin@0/dist/gunjin-shogi.js";
  import { mountGunjin } from "https://unpkg.com/@johnmorrisdotca/gunjin@0/dist/play.js";

  mountGunjin(document.querySelector("#gunjin"), createMatch("hidden-hasami", { width: 9, height: 9 }), {
    language: "en",
    material: "ivory",
    pieceStyle: "ink",
  });
</script>
  </body>
</html>
```

## 注意

- `<script type="module">` を使ってください。普通の script タグでは `import` できません。
- アドレスはメジャーバージョン（`@0`）を指定しています。パッケージが 0.x の間は、新しいバージョンを使う前に変更履歴を読むか、特定のバージョンを指定してください。
