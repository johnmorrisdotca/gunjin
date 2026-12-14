import { FR, FR_ROLES } from "./strings-fr.data.ts";
import type { GameMode, Player } from "./types.ts";

/** Supported interface locales.
 *
 * @example
 * ```ts
 * import type { Language } from "@johnmorrisdotca/gunjin";
 *
 * const value: Language = "ja";
 * console.log(value);
 * ```
 */
export type Language = "en" | "ja" | "zh" | "fr";
/** Board palettes shared with the game family.
 *
 * @example
 * ```ts
 * import type { Material } from "@johnmorrisdotca/gunjin";
 *
 * const value: Material = "wood";
 * console.log(value);
 * ```
 */
export type Material = "ivory" | "wood" | "slate";
/** Available piece silhouettes.
 *
 * @example
 * ```ts
 * import type { PieceStyle } from "@johnmorrisdotca/gunjin";
 *
 * const value: PieceStyle = "tiles";
 * console.log(value);
 * ```
 */
export type PieceStyle = "ink" | "tiles";

/** English, Japanese, Simplified Chinese and French interface labels used by the renderer and player.
 *
 * @example
 * ```ts
 * import { STRINGS } from "@johnmorrisdotca/gunjin";
 *
 * console.log(STRINGS.ja.title);
 * ```
 */
export const STRINGS = {
  en: {
    title: "Gunjin",
    pass: "Pass the device to the named player, then continue.",
    setup: "Place every piece in your home area, then submit your side.",
    turn: "Move one piece. Opponent ranks stay hidden.",
    captureFlagTurn: "Choose a move. Ranks are revealed when pieces battle.",
    battleHistory: "Recent battles",
    battle: "Battle",
    selectPiece: "Choose one of your pieces.",
    selectTarget: "Choose a highlighted destination.",
    invalidSetup: "That setup does not meet this mode's placement rules.",
    stale: "That action is out of date. Reload the current position.",
    undoSetup: "Remove last piece",
    submitSetup: "Finish setup",
    passButton: "Pass device",
    undoPass: "New match",
    offerDraw: "Offer draw",
    acceptDraw: "Accept draw",
    declineDraw: "Decline draw",
    resign: "Resign",
    newMatch: "New match",
    saveReplay: "Save public replay",
    settings: "Settings",
    material: "Board material",
    pieceStyle: "Piece style",
    mode: "Game",
    boardSize: "Board size",
    status: "Game status",
    board: "Board squares. Use arrow keys to move and Enter or Space to choose.",
    red: "Red",
    blue: "Blue",
    winner: "wins",
    draw: "Draw",
    finishObjective: "The objective piece was captured.",
    finishThreshold: "The capture threshold was reached.",
    finishBlocked: "The opponent has no legal move.",
    finishFlagWon: "The flag was captured.",
    finishFlagHeld: "The flag reached the far row and survived the reply turn.",
    finishRepetition: "The public position repeated three times.",
    finishResigned: "A player resigned.",
    finishAgreed: "The players agreed to a draw.",
    captured: "pieces captured",
    role: "piece",
    opponent: "Opponent piece",
    camp: "Safe camp",
    headquarters: "Headquarters",
    lake: "Lake",
    language: "Language",
    modeNames: {
      "hidden-hasami": "Hidden Hasami",
      "luzhanqi-mini": "Luzhanqi Mini",
      salpakan: "Salpakan Classic",
      "stratego-lite": "Hidden Capture Flag",
      "gunjin-shogi": "Gunjin Shogi · Club Rules",
    },
  },
  ja: {
    title: "軍人",
    pass: "表示されたプレイヤーに端末を渡して続けます。",
    setup: "自陣にすべての駒を置いてから配置を確定します。",
    turn: "駒を一つ動かします。相手の階級は表示されません。",
    captureFlagTurn: "駒を動かします。戦闘では両方の階級が公開されます。",
    battleHistory: "最近の戦闘",
    battle: "戦闘",
    selectPiece: "自分の駒を選びます。",
    selectTarget: "色のついた移動先を選びます。",
    invalidSetup: "この配置は、このゲームの配置ルールに合いません。",
    stale: "操作が古くなっています。最新の盤面を読み込み直してください。",
    undoSetup: "最後の駒を戻す",
    submitSetup: "配置を確定",
    passButton: "端末を渡す",
    undoPass: "新しい対局",
    offerDraw: "引き分けを提案",
    acceptDraw: "引き分けに同意",
    declineDraw: "提案を断る",
    resign: "投了",
    newMatch: "新しい対局",
    saveReplay: "公開棋譜を保存",
    settings: "設定",
    material: "盤の素材",
    pieceStyle: "駒の形",
    mode: "ゲーム",
    boardSize: "盤の大きさ",
    status: "対局状況",
    board: "盤のマスです。矢印キーで移動し、Enter または Space で選びます。",
    red: "赤",
    blue: "青",
    winner: "の勝ち",
    draw: "引き分け",
    finishObjective: "指揮官が取られました。",
    finishThreshold: "相手の駒が一つだけになりました。",
    finishBlocked: "相手に動かせる駒がありません。",
    finishFlagWon: "軍旗が取られました。",
    finishFlagHeld: "軍旗が敵陣の最奥まで進み、相手の一手を耐え抜きました。",
    finishRepetition: "同じ局面が三回くり返されました。",
    finishResigned: "相手が投了しました。",
    finishAgreed: "両者が合意しました。",
    captured: "枚を取りました",
    role: "駒",
    opponent: "相手の駒",
    camp: "安全地帯",
    headquarters: "司令部",
    lake: "湖",
    language: "言語",
    modeNames: {
      "hidden-hasami": "隠し挟み将棋",
      "luzhanqi-mini": "陸戦棋ミニ",
      salpakan: "サルパカン・クラシック",
      "stratego-lite": "隠し旗取り",
      "gunjin-shogi": "軍人将棋・将棋部ルール",
    },
  },
  zh: {
    title: "军人",
    pass: "请把设备交给指定的玩家，然后继续。",
    setup: "把所有棋子摆在己方区域，然后提交布阵。",
    turn: "移动一枚棋子。对方的军衔不会显示。",
    captureFlagTurn: "选择一步走法。棋子交战时会亮出双方军衔。",
    battleHistory: "最近的交战",
    battle: "交战",
    selectPiece: "选择一枚己方棋子。",
    selectTarget: "选择一个高亮的目标格。",
    invalidSetup: "这个布阵不符合本模式的摆放规则。",
    stale: "这个操作已失效。请重新载入当前局面。",
    undoSetup: "撤回上一枚棋子",
    submitSetup: "完成布阵",
    passButton: "传递设备",
    undoPass: "新对局",
    offerDraw: "提议和棋",
    acceptDraw: "同意和棋",
    declineDraw: "拒绝和棋",
    resign: "认输",
    newMatch: "新对局",
    saveReplay: "保存公开棋谱",
    settings: "设置",
    material: "棋盘材质",
    pieceStyle: "棋子样式",
    mode: "游戏",
    boardSize: "棋盘大小",
    status: "对局状态",
    board: "棋盘格子。用方向键移动，按 Enter 或空格键选择。",
    red: "红方",
    blue: "蓝方",
    winner: "获胜",
    draw: "和棋",
    finishObjective: "统帅被吃掉了。",
    finishThreshold: "对方只剩一枚棋子。",
    finishBlocked: "对方没有合法的走法。",
    finishFlagWon: "军旗被夺。",
    finishFlagHeld: "军旗抵达对方底线，且对方走完一回合后仍未被夺。",
    finishRepetition: "同一公开局面出现了三次。",
    finishResigned: "对方认输。",
    finishAgreed: "双方达成一致。",
    captured: "枚棋子被吃",
    role: "棋子",
    opponent: "对方棋子",
    camp: "行营",
    headquarters: "大本营",
    lake: "湖",
    language: "语言",
    modeNames: {
      "hidden-hasami": "暗棋夹将棋",
      "luzhanqi-mini": "陆战棋迷你版",
      salpakan: "Salpakan 经典版",
      "stratego-lite": "暗棋夺旗",
      "gunjin-shogi": "军人将棋 · 社团规则",
    },
  },
  fr: FR,
} as const;

/** Returns the localized interface string table.
 *
 * @param language - The display language: English, Japanese, Simplified Chinese or French.
 * @returns Returns the localized interface string table.
 * @example
 * ```ts
 * import { words } from "@johnmorrisdotca/gunjin";
 *
 * console.log(words("en").title);
 * ```
 */
export function words(language: Language = "en") {
  return STRINGS[language];
}

/** Returns the localized name for one side.
 *
 * @param language - The display language: English, Japanese, Simplified Chinese or French.
 * @param player - The acting player, 0 or 1; the lifecycle checks that this is the expected player.
 * @returns Returns the localized name for one side.
 * @example
 * ```ts
 * import { playerName } from "@johnmorrisdotca/gunjin";
 *
 * console.log(playerName("en",0));
 * ```
 */
export function playerName(language: Language, player: Player): string {
  return words(language)[player === 0 ? "red" : "blue"];
}

/** Returns the localized display name for a ruleset.
 *
 * @param language - The display language: English, Japanese, Simplified Chinese or French.
 * @param mode - The native rule-mode key.
 * @returns Returns the localized display name for a ruleset.
 * @example
 * ```ts
 * import { modeName } from "@johnmorrisdotca/gunjin";
 *
 * console.log(modeName("ja","hidden-hasami"));
 * ```
 */
export function modeName(language: Language, mode: GameMode): string {
  return words(language).modeNames[mode];
}

/** Returns a localized piece label, with a readable fallback for unknown roles.
 *
 * @param language - The display language: English, Japanese, Simplified Chinese or French.
 * @param role - The native role identifier to label.
 * @returns Returns a localized piece label, with a readable fallback for unknown roles.
 * @example
 * ```ts
 * import { roleName } from "@johnmorrisdotca/gunjin";
 *
 * console.log(roleName("ja","leader"));
 * ```
 */
export function roleName(language: Language, role: string): string {
  if (language === "fr") return FR_ROLES[role] ?? role;
  if (language === "zh") {
    const zh: Record<string, string> = {
      leader: "统帅",
      guard: "卫兵",
      commander: "司令",
      officer: "军官",
      soldier: "士兵",
      engineer: "工兵",
      bomb: "炸弹",
      mine: "地雷",
      flag: "军旗",
      "five-star": "五星上将",
      "four-star": "四星上将",
      "three-star": "三星中将",
      "two-star": "二星少将",
      "one-star": "一星准将",
      colonel: "上校",
      "lieutenant-colonel": "中校",
      major: "少校",
      captain: "上尉",
      "first-lieutenant": "中尉",
      "second-lieutenant": "少尉",
      sergeant: "中士",
      private: "列兵",
      spy: "间谍",
      scout: "侦察兵",
      marshal: "元帅",
      general: "上将",
      miner: "工兵",
      lieutenant: "中尉",
      "lieutenant-general": "中将",
      "major-general": "少将",
      aircraft: "飞机",
      tank: "坦克",
      cavalry: "骑兵",
    };
    return zh[role] ?? role;
  }
  if (language === "ja") {
    const ja: Record<string, string> = {
      leader: "指揮官",
      guard: "護衛",
      commander: "司令官",
      officer: "将校",
      soldier: "兵士",
      engineer: "工兵",
      bomb: "爆弾",
      mine: "地雷",
      flag: "軍旗",
      "five-star": "五つ星",
      "four-star": "四つ星",
      "three-star": "三つ星",
      "two-star": "二つ星",
      "one-star": "一つ星",
      colonel: "大佐",
      "lieutenant-colonel": "中佐",
      major: "少佐",
      captain: "大尉",
      "first-lieutenant": "中尉",
      "second-lieutenant": "少尉",
      sergeant: "軍曹",
      private: "兵",
      spy: "スパイ",
      scout: "偵察兵",
      marshal: "元帥",
      general: "大将",
      miner: "工兵",
      lieutenant: "中尉",
      "lieutenant-general": "中将",
      "major-general": "少将",
      aircraft: "飛行機",
      tank: "戦車",
      cavalry: "騎兵",
    };
    return ja[role] ?? role;
  }
  const names: Record<string, string> = {
    marshal: "Marshal",
    general: "General",
    miner: "Miner",
    bomb: "Bomb",
    "lieutenant-general": "Lieutenant General",
    "major-general": "Major General",
    "lieutenant-colonel": "Lieutenant Colonel",
    "second-lieutenant": "Second Lieutenant",
    aircraft: "Aircraft",
    tank: "Tank",
    cavalry: "Cavalry",
  };
  if (names[role]) return names[role];
  return role.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}
