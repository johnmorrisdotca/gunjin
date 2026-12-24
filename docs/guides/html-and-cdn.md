---
title: Plain HTML and CDNs
section: how-to
order: 16
description: Put a game on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step: one module script imports the package from a CDN and mounts the player.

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

## Notes

- Use `<script type="module">`. A classic script cannot `import`.
- The address names the major version (`@0`). While the package is at 0.x, read the changelog before a new version, or name an exact one.
