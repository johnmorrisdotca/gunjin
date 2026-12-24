// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this game's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { createMatch } from "./dist/gunjin-shogi.js";
import { mountGunjin } from "./dist/play.js";
import { embedAddress, snippet, USUAL } from "./snippets.js";

const panel = document.getElementById("embed-panel");
const options = document.getElementById("embed-options");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { ...USUAL };

const now = () => ({ ...choices, lang: lang() });

/** The picture the code makes: the player itself, on the board chosen. */
function preview() {
  const { game, board, material, pieces } = now();
  const box = document.createElement("div");
  // The panel draws the picture inside its own shadow, where the page's stylesheet does not reach, so the player's two
  // colours are handed to it here.
  box.style.cssText = "--kz-ink: var(--ink); --kz-paper: var(--surface); width: 100%; box-sizing: border-box";
  const size = game === "hidden-hasami" ? { width: board, height: board } : {};
  mountGunjin(box, createMatch(game, size), { language: lang(), material, pieceStyle: pieces });
  return box;
}

function refresh() {
  panel.setAttribute("lang", lang());
  for (const group of options.querySelectorAll("[data-choice]")) {
    const name = group.dataset.choice;
    group.disabled = name === "board" && choices.game !== "hidden-hasami";
    for (const button of group.querySelectorAll("button"))
      button.setAttribute("aria-pressed", String(!group.disabled && button.dataset.value === String(choices[name])));
  }
  panel.setAttribute("size", String(choices.size));
  panel.openHref = embedAddress(now(), "");
  panel.update();
}

for (const group of options.querySelectorAll("[data-choice]")) {
  const name = group.dataset.choice;
  for (const button of group.querySelectorAll("button"))
    button.addEventListener("click", () => {
      choices[name] = name === "board" || name === "size" ? Number(button.dataset.value) : button.dataset.value;
      refresh();
    });
}

panel.generate = ({ kind, size, preview: picture }) =>
  snippet(kind, { ...choices, size, lang: lang() }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () =>
  lang() === "ja" ? "Gunjin は MIT ライセンスのオープンソースです。" : "Gunjin is open source under the MIT licence.";
new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
refresh();
