---
title: Vite and webpack
section: how-to
order: 17
description: Install the package and mount a game in a Vite or webpack project.
---

Install it.

```sh
npm install @johnmorrisdotca/gunjin
```

## Vite

The page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Gunjin with Vite</title>
  </head>
  <body>
    <div id="gunjin"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

The script. Vite builds this entry with no configuration.

```ts no-check
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";

const host = document.querySelector<HTMLElement>("#gunjin")!;
host.style.maxWidth = "480px";
mountGunjin(host, createMatch("hidden-hasami", { width: 9, height: 9 }), {
  language: "en",
  material: "ivory",
  pieceStyle: "ink",
});
```

## webpack

The entry. It makes its element with the DOM, so no HTML is needed.

```js no-check
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";

const host = document.createElement("div");
host.style.maxWidth = "480px";
document.body.append(host);
mountGunjin(host, createMatch("hidden-hasami", { width: 9, height: 9 }), { language: "en" });
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
