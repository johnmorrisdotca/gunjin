// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's shared
// head, header and footer, with the family's stylesheet, Gunjin's own, the page's script and the compiled
// library beside it (site/dist, so that the page imports ./dist and works under /gunjin/ as well as at a root).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";
import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_SCRIPT,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "gunjin";
const ALT =
  "Gunjin: three boards seen from one side, Gunjin Shogi, Hidden Capture Flag with its lakes and Salpakan, the other side's ranks hidden.";
const icon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='70' font-size='42' text-anchor='middle' fill='%23f3efe4'%3E軍人%3C/text%3E%3C/svg%3E";
const HEADER = {
  en: {
    name: "Gunjin 軍人",
    what: "Hidden-rank strategy games",
    description: "Play hidden-rank strategy board games with two people on one device.",
  },
  ja: {
    name: "軍人 Gunjin",
    what: "階級を隠す戦略ゲーム",
    description: "駒の階級を隠して遊ぶ戦略ボードゲームを、1台の端末で2人で楽しめます。",
  },
};
const credits = pageCreditsHtml(
  {
    en: ["Gunjin draws the boards and pieces (MIT). The rules list their sources."],
    ja: ["盤と駒は Gunjin が描いています（MIT）。出典はルール（英語）に載せています。"],
  },
  { href: "https://github.com/johnmorrisdotca/gunjin/blob/main/docs/RULES.md" },
);
const embedCredits = pageCreditsHtml(
  {
    en: ["A game from the Gunjin package (MIT)."],
    ja: ["Gunjin パッケージのゲームです（MIT）。"],
  },
  { href: "https://johnmorrisdotca.github.io/gunjin/", embed: true },
);
rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
cpSync("docs/RULES.md", "site/rules.md");
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n/* WCAG AA contrast on the light page. */\n:root { --muted: #646961; }\n`,
);
const page = readFileSync("demo/index.html", "utf8")
  .replace(
    "<!--family:head-->",
    familyHead({
      id,
      title: "Gunjin 軍人 — Hidden-rank strategy games",
      description:
        "Play five hidden-rank strategy board games on one device, in English and Japanese: Hidden Hasami, Luzhanqi Mini, Salpakan Classic, Hidden Capture Flag and Gunjin Shogi. Free and open source.",
      ogTitle: "Gunjin hidden-rank strategy games",
      ogDescription: "Five hidden-rank strategy games for two people sharing one device.",
    }),
  )
  .replace("<!--family-thumbnail-->", thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }))
  .replace(
    "<!--family-header-->",
    familyHeader({
      id,
      links: [
        { href: "rules.md", say: "pageRules" },
        { href: "docs/index.html", say: "pageDocs" },
        { href: "api.html", say: "pageApi" },
      ],
    }),
  )
  .replace("<!--frame:header-->", pageHeaderHtml(HEADER))
  .replace("<!--frame:credits-->", credits)
  .replace("<!--family-footer-->", familyFooter({ id }))
  .replace("<!--family-unreviewed-->", familyUnreviewed({ id }))
  .replace(
    "<!--family-script-->",
    `<script>${FAMILY_SCRIPT}</script>\n  <script type="module" src="kazoku-parts.js"></script>`,
  );
writeFileSync("site/index.html", page);
writeFileSync("site/embed.html", readFileSync("demo/embed.html", "utf8").replace("<!--frame:credits-->", embedCredits));
const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
await bundle({
  entryPoints: ["demo/embed-panel.js"],
  outfile: "site/embed-panel.js",
  allowOverwrite: true,
  external: ["./dist/*"],
});
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Gunjin", icon }));
console.log("site/ is ready to preview or publish.");
