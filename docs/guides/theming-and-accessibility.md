---
title: Theming and accessibility
section: how-to
order: 15
description: Change how the player looks, and see how to use it with a keyboard or a screen reader.
---

## Theming

`mountGunjin(element, match, options?)` accepts:

| Option | Values | Purpose |
| --- | --- | --- |
| `language` | `"en"`, `"ja"`, `"zh"`, `"fr"` | Interface language |
| `material` | `"ivory"`, `"wood"`, `"slate"` | Board palette |
| `pieceStyle` | `"ink"`, `"tiles"` | Circular or square piece marks |
| `onChange` | `(position: PublicPosition) => void` | Receive redacted public position updates |
| `onFinish` | `(result: { winner: Player \| null; reason: string }) => void` | Receive a finished result |

The returned handle provides `view()`, `replay()`, `set(options)`, and
`destroy()`. `drawGunjinBoard(view, options?)` returns SVG text and accepts
`language`, `material`, `pieceStyle`, `selected`, `targets`, and setup `draft`
options. See [docs/API.md](../API.md) for the typed details.

The player's own styles are scoped under the `.gj-root` class; its text, buttons and handoff panel take
their colours from the page's `--kz-ink` and `--kz-paper` custom properties when the page
sets them, so one line of CSS on a parent changes both.

## Accessibility

What the package does, and where it stops.

- **Every square is a button**, so the board can be played without a pointer: Tab reaches the board, the arrow keys move from square to square, and Enter or Space chooses a piece and then its destination. The board's label says so, and each square says its piece's role (or "Opponent piece" for a hidden one) and, when it is a possible destination, that it is one to choose.
- **The game's state is announced.** The line above the board (whose turn it is, what to do next, how the game ended) is a live status, so a change in it is spoken without moving focus.
- **Focus is visible**: the square that has focus has a 3 px gold outline (`#c4972e`).
- **Buttons are at least 2.75 rem high**, and the board and its squares scale with the page, so they can be pressed on a phone.
- **Colour is not the only mark.** The two sides are told apart by colour (red and blue) and by their marks: a side's own pieces carry letters or kanji for their role, the other side's are plain discs. A disc is never a role in disguise.
- **Nothing moves by itself**: there is no animation and no timer, so a reduced-motion setting changes nothing.
- **Privacy is part of it.** The handoff screen names the player the device goes to and hides the board until that player presses the button, so a person who is looking over a shoulder sees nothing they should not.
- **Not yet.** The handoff panel is a plain panel, not a dialog, so a screen reader is not told that it has appeared. Contrast between a piece's letters and its disc has not been measured on the three materials. Corrections are welcome as [issues](https://github.com/johnmorrisdotca/gunjin/issues).
