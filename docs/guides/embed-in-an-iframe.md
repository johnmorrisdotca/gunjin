---
title: Embed in an iframe
section: how-to
order: 18
description: Show a game on a page that cannot run your script, with one iframe of the embed page.
---

An iframe of the embed page needs no code of your own. It holds one game for two people on one device, and keeps it apart from your page's styles.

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

## The address

| Key | Values | Without it |
| --- | --- | --- |
| `game` | `hidden-hasami`, `luzhanqi-mini`, `salpakan`, `stratego-lite`, `gunjin-shogi` | `hidden-hasami` |
| `board` | `7`, `9` (Hidden Hasami only) | `9` |
| `material` | `ivory`, `wood`, `slate` | `ivory` |
| `pieces` | `ink`, `tiles` | `ink` |
| `lang` | `en`, `ja`, `zh`, `fr` | `en` |
| `theme` | `light`, `dark` | the reader's device |

## Notes

- Give the frame a `title` and a size. A larger board is taller than a smaller one, and what does not fit scrolls inside the frame.
- The frame stores nothing and loads nothing from another site.
