import { createMatch as createGunjinShogiMatch } from "./dist/gunjin-shogi.js";
import { createHasamiMatch } from "./dist/hasami.js";
import { createLuzhanqiMiniMatch } from "./dist/luzhanqi-mini.js";
import { mountGunjin } from "./dist/play.js";
import { createSalpakanMatch } from "./dist/salpakan.js";
import { createMatch as createStrategoLiteMatch } from "./dist/stratego-lite.js";

const controls = {
  mode: document.querySelector("#mode"),
  size: document.querySelector("#size"),
  material: document.querySelector("#material"),
  pieceStyle: document.querySelector("#piece-style"),
  new: document.querySelector("#new"),
};
const choices = { mode: "hidden-hasami", size: "9", material: "ivory", pieceStyle: "ink" };
const host = document.querySelector("#player");
let mounted;
let language = "en";
const pageLanguage = familyLanguage({
  id: "gunjin",
  words: {
    en: {
      pitch: "Five hidden-rank strategy games for two people sharing one device.",
      name: "Gunjin (軍人) is Japanese for a soldier, and the first word of Gunjin Shogi, soldier chess.",
      nameLink: "About the name",
      pageRules: "Rules",
      pageDocs: "Docs",
      pageApi: "API",
      foot: "Play together, one device at a time.",
      family: "Part of the family",
      licence: "MIT licence",
      help: "Help",
      helpTip: "Show explanations for settings.",
      mode: "Game",
      boardSize: "Board",
      material: "Board material",
      materialIvory: "Ivory",
      materialWood: "Wood",
      materialSlate: "Slate",
      pieceStyle: "Piece style",
      pieceInk: "Ink",
      pieceTiles: "Tiles",
      newMatch: "New game",
      pageEmbed: "Put it in your page",
      pageEmbedNote: "Choose a game and how it looks, then copy the code.",
      embedSize: "Size",
      rules: "Rules",
      allRules: "Read the full rules",
      modeHasami: "Hidden Hasami",
      modeLuzhanqi: "Luzhanqi Mini",
      modeSalpakan: "Salpakan Classic",
      modeStratego: "Hidden Capture Flag",
      modeGunjinShogi: "Gunjin Shogi · Club Rules",
    },
    ja: {
      pitch: "一台の端末を二人で使う、階級を隠す五つの対戦ゲームです。",
      name: "「軍人」は兵士のことで、軍人将棋の最初の言葉です。",
      nameLink: "名前について",
      pageRules: "ルール",
      pageDocs: "ドキュメント",
      pageApi: "API（英語）",
      foot: "一台の端末で一緒に遊べます。",
      family: "ファミリー",
      licence: "MITライセンス",
      help: "説明",
      helpTip: "設定の説明を表示します。",
      mode: "ゲーム",
      boardSize: "盤の大きさ",
      material: "盤の素材",
      materialIvory: "アイボリー",
      materialWood: "木目",
      materialSlate: "スレート",
      pieceStyle: "駒の形",
      pieceInk: "丸駒",
      pieceTiles: "角駒",
      newMatch: "新しい対局",
      pageEmbed: "自分のページに入れる",
      pageEmbedNote: "ゲームと見た目を選ぶと、コードをコピーできます。",
      embedSize: "大きさ",
      rules: "ルール",
      allRules: "ルールを読む",
      modeHasami: "隠し挟み将棋",
      modeLuzhanqi: "陸戦棋ミニ",
      modeSalpakan: "サルパカン・クラシック",
      modeStratego: "隠し旗取り",
      modeGunjinShogi: "軍人将棋・将棋部ルール",
    },
  },
  onChange: (next) => {
    language = next;
    docsLink(language);
    mounted?.set({ language });
  },
});

function makeMatch() {
  if (choices.mode === "hidden-hasami") {
    const size = Number(choices.size);
    return createHasamiMatch({ width: size, height: size });
  }
  if (choices.mode === "luzhanqi-mini") return createLuzhanqiMiniMatch();
  if (choices.mode === "salpakan") return createSalpakanMatch();
  if (choices.mode === "stratego-lite") return createStrategoLiteMatch("stratego-lite");
  return createGunjinShogiMatch("gunjin-shogi");
}

function start() {
  mounted?.destroy();
  mounted = mountGunjin(host, makeMatch(), { language, material: choices.material, pieceStyle: choices.pieceStyle });
}

/** Marks the buttons chosen. Only Hidden Hasami has a board size to choose, and its row keeps its room either way. */
function paint() {
  controls.size.disabled = choices.mode !== "hidden-hasami";
  for (const [name, group] of Object.entries(controls))
    for (const button of group.querySelectorAll("button[data-value]"))
      button.setAttribute("aria-pressed", String(!group.disabled && button.dataset.value === choices[name]));
}

for (const [name, group] of Object.entries(controls))
  for (const button of group.querySelectorAll("button[data-value]"))
    button.addEventListener("click", () => {
      choices[name] = button.dataset.value;
      paint();
      if (name === "material" || name === "pieceStyle")
        mounted?.set({ material: choices.material, pieceStyle: choices.pieceStyle });
    });
controls.new.addEventListener("click", start);
language = pageLanguage.lang;
paint();
start();

function docsLink(language) {
  document
    .querySelector('[data-say="pageDocs"]')
    ?.setAttribute("href", language === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink(pageLanguage.lang);
