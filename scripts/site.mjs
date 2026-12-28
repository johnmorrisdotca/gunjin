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
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "gunjin";
const ALT =
  "Gunjin: three boards seen from one side, Gunjin Shogi, Hidden Capture Flag with its lakes and Salpakan, the other side's ranks hidden.";
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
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
cpSync(familyCssPath(), "site/family.css");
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
        { href: "docs/index.html", say: "pageDocs" },
        { href: "api.html", say: "pageApi" },
      ],
    }),
  )
  .replace(
    "<!--family-footer-->",
    familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href }),
  )
  .replace("<!--family-unreviewed-->", familyUnreviewed({ id }))
  .replace(
    "<!--family-script-->",
    `<script>${FAMILY_SCRIPT}</script>\n  <script type="module" src="kazoku-parts.js"></script>`,
  );
writeFileSync("site/index.html", withFamilyTabs(page, { id, api: "api.html" }));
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
console.log("site/ is ready to preview or publish.");
