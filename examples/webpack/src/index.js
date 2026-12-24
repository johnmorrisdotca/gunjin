import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";

const host = document.createElement("div");
host.style.maxWidth = "480px";
document.body.append(host);
mountGunjin(host, createMatch("hidden-hasami", { width: 9, height: 9 }), { language: "en" });
