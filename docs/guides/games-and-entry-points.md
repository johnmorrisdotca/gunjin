---
title: Games and entry points
section: explanation
order: 14
description: The five games, the entry points and the calls to learn first.
---

## The five games

All five share one match lifecycle (`setup`, `pass`, `play`, `finished`), one view and one replay, and differ in their boards, their pieces and how a side wins. The full rules, with the places each one departs from a traditional game, are in [docs/RULES.md](../RULES.md).

| Game | Mode key | Board | A side's pieces | How a side wins |
| --- | --- | --- | --- | --- |
| Hidden Hasami | `hidden-hasami` | 7×7 or 9×9 | one leader and six or eight guards, all moving alike | capture the leader, leave the other side one stone or no legal move |
| Luzhanqi Mini | `luzhanqi-mini` | 7×8, with four camps and two headquarters a side | 14: commander, two officers, three soldiers, three engineers, two bombs, two mines, a flag | capture the flag, or leave the opponent no mobile piece |
| Salpakan Classic | `salpakan` | 9×8 | 21: from five stars to second lieutenant, a sergeant, six privates, two spies and a flag | capture the flag, or carry your own flag to the far row and survive the reply |
| Hidden Capture Flag | `stratego-lite` | 10×10, with two 2×2 lakes | 40: the original roster, marshal to flag, with six bombs | take the flag, or leave the opponent no move |
| Gunjin Shogi · Club Rules | `gunjin-shogi` | 9×9, with four headquarters | 31: general to flag, with aircraft, tanks, engineers and mines | capture the flag, or enter a headquarters with a piece that may |

What is hidden differs too. In four of the games a battle tells the other side nothing but the result. In Hidden Capture Flag a battle reveals both ranks in the public record, the way the traditional game does, and nothing else is revealed.

### Entry points

Each concern is an entry of its own, so a page loads only what it uses.

| Import | Use |
| --- | --- |
| `@johnmorrisdotca/gunjin` | Redacted views, public replay, shared types, drawing and styling exports |
| `@johnmorrisdotca/gunjin/hasami` | Hidden Hasami match creation, roster, setup and moves |
| `@johnmorrisdotca/gunjin/luzhanqi-mini` | Luzhanqi Mini match creation, roster, setup and moves |
| `@johnmorrisdotca/gunjin/salpakan` | Salpakan Classic match creation, roster, setup and moves |
| `@johnmorrisdotca/gunjin/stratego-lite` | Hidden Capture Flag: the generic match calls, resigning and draws, its rules and its battle table |
| `@johnmorrisdotca/gunjin/gunjin-shogi` | Gunjin Shogi: the generic match calls, resigning and draws, its rules and its battle table |
| `@johnmorrisdotca/gunjin/trusted` | Full-match serialization for trusted host code: `encodeTrustedMatch` and `decodeTrustedMatch` |
| `@johnmorrisdotca/gunjin/views` | Player and spectator redaction, legal move coordinates, board features (camps, headquarters, lakes) |
| `@johnmorrisdotca/gunjin/draw` | SVG board drawing |
| `@johnmorrisdotca/gunjin/play` | Pass-the-device browser player |

The **generic match calls**, `createMatch(mode, size?)`, `rosterForSetup`, `submitSetup`, `acknowledgePass` and `playMove`, take a match of any mode, and are exported by `/stratego-lite` and `/gunjin-shogi`. The other three modes have entries of their own for creating a match, dealing its roster, taking a setup and applying a move, and use those two entries' `acknowledgePass` to take the handoff. The calls that end a match without a capture, `offerDraw`, `acceptDraw`, `declineDraw` and `resignMatch`, take a match of any mode and are exported by the same two entries (see [End a match by resigning or by agreement](match-recipes.md#end-a-match-by-resigning-or-by-agreement)).

### The calls to learn first

| Function | Purpose |
| --- | --- |
| `createHasamiMatch(size?)`, `createLuzhanqiMiniMatch()`, `createSalpakanMatch()` | Create mode-specific matches |
| `createMatch(mode, size?)` | Create any supported match from the generic entry points |
| `rosterForSetup(match, player)` and mode roster functions | Read the current player's piece roster |
| `submitSetup(match, player, placements, expectedSetupStep)` | Validate and submit a private setup immutably |
| `playMove(match, player, { from, to, expectedTurn })` | Validate and apply a move immutably |
| `resignMatch(match, player, expectedTurn)`, `offerDraw`, `acceptDraw`, `declineDraw` | End a match by resignation, or by agreement |
| `viewForPlayer(match, player)`, `publicPosition(match)` | Return role-redacted views |
| `publicReplay(match)`, `encodePublicReplay(match)`, `decodePublicReplay(json)` | Create, encode, and validate role-safe replay records |
| `drawGunjinBoard(view, options?)`, `mountGunjin(element, match, options?)` | Draw SVG or mount the local player |

Calls that make or change a full match belong in trusted host code. Never
send a full `AuthoritativeMatch` or trusted serialization to an opponent.
The local browser player is intended for casual, same-device hotseat play;
a person with access to the browser process can inspect its memory.
