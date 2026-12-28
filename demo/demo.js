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
      howAim: "The aim",
      howAimText: "Find and take the other side's most important piece, without seeing which pieces are which.",
      howSetup: "Setting up",
      howSetupText: "Place your pieces in secret, then pass the device. The other player does the same.",
      howTurn: "A turn",
      howTurnText:
        "Tap one of your pieces, then a square. Pass the device after each move, so that nobody sees the other side's ranks.",
      howHasami: "Hidden Hasami",
      howHasamiText: "Pieces slide in straight lines and take what they sandwich. Take the hidden leader to win.",
      howLuzhanqi: "Luzhanqi Mini",
      howLuzhanqiText:
        "Pieces move one square. The higher rank wins a battle, bombs remove both pieces, and engineers clear mines. Take the flag to win.",
      howSalpakan: "Salpakan Classic",
      howSalpakanText:
        "Pieces move one square. The higher rank wins, spies beat officers, and privates beat spies. Take the flag, or bring yours to the far row and keep it there for a turn.",
      howFlag: "Hidden Capture Flag",
      howFlagText:
        "Forty pieces a side on a board with two lakes. Scouts go any distance, miners clear bombs, and a spy can take the marshal. Take the flag to win.",
      howShogi: "Gunjin Shogi",
      howShogiText:
        "Soldier chess by a school club's rules, with planes, tanks and mines. Take the flag or enter the other side's headquarters to win.",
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
      pageDocs: "ドキュメント",
      pageApi: "API",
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
      howAim: "目標",
      howAimText: "どの駒が何かわからないまま、相手のいちばん大切な駒を見つけて取ります。",
      howSetup: "並べる",
      howSetupText: "相手に見えないように自分の駒を並べて、端末を渡します。相手も同じように並べます。",
      howTurn: "手番",
      howTurnText:
        "自分の駒をタップしてから、マスをタップします。相手の駒の階級が見えないように、1手ごとに端末を渡します。",
      howHasami: "隠し挟み将棋",
      howHasamiText: "駒はまっすぐ何マスでも進み、挟んだ駒を取ります。隠れている指揮官を取ると勝ちです。",
      howLuzhanqi: "陸戦棋ミニ",
      howLuzhanqiText:
        "駒は1マスずつ進みます。階級の高い駒が勝ち、爆弾は両方の駒をなくし、工兵は地雷を取りのぞきます。軍旗を取ると勝ちです。",
      howSalpakan: "サルパカン・クラシック",
      howSalpakanText:
        "駒は1マスずつ進みます。階級の高い駒が勝ちますが、スパイは将校に、兵卒はスパイに勝ちます。旗を取るか、自分の旗をいちばん奥の列まで進めて1手番守ると勝ちです。",
      howFlag: "隠し旗取り",
      howFlagText:
        "湖が2つある盤で、40枚ずつの駒を使います。斥候は何マスでも進み、工兵は爆弾を取りのぞき、スパイは元帥を取れます。旗を取ると勝ちです。",
      howShogi: "軍人将棋",
      howShogiText:
        "将棋部のルールで遊ぶ軍人将棋です。飛行機、戦車、地雷もあります。軍旗を取るか、相手の司令部に入ると勝ちです。",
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
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", language === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink(pageLanguage.lang);
