// A server holds the whole match and sends each player only what that player may see. No DOM, no browser globals.
import { createMatch, rosterForSetup, submitSetup } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { viewForPlayer } from "@johnmorrisdotca/gunjin/views";

const match = createMatch("hidden-hasami", { width: 9, height: 9 });
const placements = rosterForSetup(match, 0).map((kind, x) => ({ kind, x, y: 8 }));
const next = submitSetup(match, 0, placements, match.setupStep);
// While the device changes hands the board is covered: a view holds no pieces at all.
console.log(next.phase, viewForPlayer(next, 1).pieces);
