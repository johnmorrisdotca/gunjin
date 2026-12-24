import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";

const host = document.querySelector<HTMLElement>("#gunjin")!;
host.style.maxWidth = "480px";
mountGunjin(host, createMatch("hidden-hasami", { width: 9, height: 9 }), {
  language: "en",
  material: "ivory",
  pieceStyle: "ink",
});
