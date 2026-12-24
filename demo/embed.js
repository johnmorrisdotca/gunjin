// The embed page: one game on one device, set up as its address says.
import { createMatch } from "./dist/gunjin-shogi.js";
import { mountGunjin } from "./dist/play.js";
import { modeName, words } from "./dist/strings.js";

const asked = new URLSearchParams(location.search);
const choice = (name, allowed, usual) => (allowed.includes(asked.get(name)) ? asked.get(name) : usual);
const language = choice("lang", ["en", "ja", "zh", "fr"], "en");
document.documentElement.lang = language;
if (["light", "dark"].includes(asked.get("theme"))) document.documentElement.dataset.theme = asked.get("theme");

const game = choice(
  "game",
  ["hidden-hasami", "luzhanqi-mini", "salpakan", "stratego-lite", "gunjin-shogi"],
  "hidden-hasami",
);
const board = Number(choice("board", ["7", "9"], "9"));
const title = `${words(language).title}${language === "ja" ? "：" : ": "}${modeName(language, game)}`;
document.title = title;
document.getElementById("title").textContent = title;

mountGunjin(
  document.getElementById("player"),
  createMatch(game, game === "hidden-hasami" ? { width: board, height: board } : {}),
  {
    language,
    material: choice("material", ["ivory", "wood", "slate"], "ivory"),
    pieceStyle: choice("pieces", ["ink", "tiles"], "ink"),
  },
);
document.documentElement.dataset.ready = "true";
