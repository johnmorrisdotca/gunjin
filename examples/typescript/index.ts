import type { GameMode, PlayerView } from "@johnmorrisdotca/gunjin";
import { createMatch, rosterForSetup } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const mode: GameMode = "salpakan";
const match = createMatch(mode);
const view: PlayerView = viewForPlayer(match, 0);
console.log(rosterForSetup(match, 0).length, view.phase);

// @ts-expect-error a mode is one of the five game keys, not any text
const wrong: GameMode = "chess";
console.log(wrong);
