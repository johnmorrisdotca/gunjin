// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/gunjin/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/gunjin@0/dist/";
const PACKAGE = "@johnmorrisdotca/gunjin";

export const USUAL = { game: "hidden-hasami", board: 9, material: "ivory", pieces: "ink", size: 480, lang: "en" };

/** The size of each game's board where it has one fixed size, as width and height in squares. */
const BOARDS = { "luzhanqi-mini": [7, 8], salpakan: [9, 8], "stratego-lite": [10, 10], "gunjin-shogi": [9, 9] };

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  const { game, board, material, pieces, lang } = choices;
  const query = new URLSearchParams({
    game,
    ...(game === "hidden-hasami" ? { board } : {}),
    material,
    pieces,
    lang,
  });
  return `${base}embed.html?${query}`;
}

/** A frame tall enough for the board at this width, with the line above it, the buttons and the credit under it. */
export function frameHeight({ game, size }) {
  const [width, height] = BOARDS[game] ?? [1, 1];
  return Math.round((size * height) / width) + (size < 480 ? 310 : 240);
}

const match = ({ game, board }) =>
  game === "hidden-hasami" ? `createMatch("${game}", { width: ${board}, height: ${board} })` : `createMatch("${game}")`;

/** The options, one to a line, as the call's last argument at the depth the call stands at. */
const look = ({ lang, material, pieces }, pad = "") =>
  `{\n${pad}  language: "${lang}",\n${pad}  material: "${material}",\n${pad}  pieceStyle: "${pieces}",\n${pad}}`;

const imports = `import { createMatch } from "${PACKAGE}/gunjin-shogi";
import { mountGunjin } from "${PACKAGE}/play";`;

const html = (choices) => `<div id="gunjin" style="max-width: ${choices.size}px"></div>
<script type="module">
  import { createMatch } from "${CDN}gunjin-shogi.js";
  import { mountGunjin } from "${CDN}play.js";

  mountGunjin(document.querySelector("#gunjin"), ${match(choices)}, ${look(choices, "  ")});
</script>`;

const module = (choices) => `${imports}

const host = document.querySelector<HTMLElement>("#gunjin")!;
host.style.maxWidth = "${choices.size}px";
mountGunjin(host, ${match(choices)}, ${look(choices)});`;

const react = (choices) => `${imports}
import { useEffect, useRef } from "react";

export function Game() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mounted = mountGunjin(host.current!, ${match(choices)}, ${look(choices, "    ")});
    return () => mounted.destroy();
  }, []);
  return <div ref={host} style={{ maxWidth: ${choices.size} }} />;
}`;

const vue = (choices) => `<script setup lang="ts">
${imports.replace("mountGunjin }", "type GunjinMount, mountGunjin }")}
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

const host = useTemplateRef<HTMLDivElement>("host");
let mounted: GunjinMount | undefined;
onMounted(() => {
  mounted = mountGunjin(host.value!, ${match(choices)}, ${look(choices, "  ")});
});
onBeforeUnmount(() => mounted?.destroy());
</script>

<template>
  <div ref="host" style="max-width: ${choices.size}px"></div>
</template>`;

const svelte = (choices) => `<script lang="ts">
  ${imports.replace("\n", "\n  ")}
  import { onMount } from "svelte";

  let host: HTMLDivElement;
  onMount(() => {
    const mounted = mountGunjin(host, ${match(choices)}, ${look(choices, "    ")});
    return () => mounted.destroy();
  });
</script>

<div bind:this={host} style="max-width: ${choices.size}px"></div>`;

const angular = (
  choices,
) => `import { type AfterViewInit, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
${imports.replace("mountGunjin }", "type GunjinMount, mountGunjin }")}

@Component({
  selector: "app-game",
  standalone: true,
  template: \`<div #host style="max-width: ${choices.size}px"></div>\`,
})
export class GameComponent implements AfterViewInit, OnDestroy {
  @ViewChild("host") host!: ElementRef<HTMLDivElement>;
  private mounted?: GunjinMount;
  ngAfterViewInit() {
    this.mounted = mountGunjin(this.host.nativeElement, ${match(choices)}, ${look(choices, "    ")});
  }
  ngOnDestroy() {
    this.mounted?.destroy();
  }
}`;

const iframe = (choices, base) => `<iframe
  src="${embedAddress(choices, base).replace(/&/g, "&amp;")}"
  title="Gunjin"
  width="${choices.size}"
  height="${frameHeight(choices)}"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>`;

const WRITERS = { html, module, react, vue, angular, svelte, iframe };

export const snippet = (kind, choices, base = SITE) => WRITERS[kind](choices, base);
