---
title: React, Vue, Svelte and Angular
section: how-to
order: 19
description: Mount the player in a component and remove it with the component.
---

Gunjin has no component of its own: `mountGunjin` draws into an element you give it, and its handle's `destroy` removes it. Each example mounts when the component appears and removes it when the component goes.

## React

`Game.tsx`

```tsx no-check
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { mountGunjin } from "@johnmorrisdotca/gunjin/play";
import { useEffect, useRef } from "react";

export function Game() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mounted = mountGunjin(host.current!, createMatch("hidden-hasami", { width: 9, height: 9 }), {
      language: "en",
      material: "ivory",
      pieceStyle: "ink",
    });
    return () => mounted.destroy();
  }, []);
  return <div ref={host} style={{ maxWidth: 480 }} />;
}
```

Mount it as usual.

```tsx no-check
import { createRoot } from "react-dom/client";
import { Game } from "./Game";

createRoot(document.getElementById("root")!).render(<Game />);
```

## Vue

`Game.vue`

```vue no-check
<script setup lang="ts">
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { type GunjinMount, mountGunjin } from "@johnmorrisdotca/gunjin/play";
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

const host = useTemplateRef<HTMLDivElement>("host");
let mounted: GunjinMount | undefined;
onMounted(() => {
  mounted = mountGunjin(host.value!, createMatch("hidden-hasami", { width: 9, height: 9 }), {
    language: "en",
    material: "ivory",
    pieceStyle: "ink",
  });
});
onBeforeUnmount(() => mounted?.destroy());
</script>

<template>
  <div ref="host" style="max-width: 480px"></div>
</template>
```

Mount it as usual.

```ts no-check
import { createApp } from "vue";
import Game from "./Game.vue";

createApp(Game).mount("#root");
```

## Svelte

`Game.svelte`

```svelte no-check
<script lang="ts">
  import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
  import { mountGunjin } from "@johnmorrisdotca/gunjin/play";
  import { onMount } from "svelte";

  let host: HTMLDivElement;
  onMount(() => {
    const mounted = mountGunjin(host, createMatch("hidden-hasami", { width: 9, height: 9 }), {
      language: "en",
      material: "ivory",
      pieceStyle: "ink",
    });
    return () => mounted.destroy();
  });
</script>

<div bind:this={host} style="max-width: 480px"></div>
```

Mount it as usual.

```ts no-check
import { mount } from "svelte";
import Game from "./Game.svelte";

mount(Game, { target: document.getElementById("root")! });
```

## Angular

`game.component.ts`

```ts no-check
import { type AfterViewInit, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { createMatch } from "@johnmorrisdotca/gunjin/gunjin-shogi";
import { type GunjinMount, mountGunjin } from "@johnmorrisdotca/gunjin/play";

@Component({
  selector: "app-game",
  standalone: true,
  template: `<div #host style="max-width: 480px"></div>`,
})
export class GameComponent implements AfterViewInit, OnDestroy {
  @ViewChild("host") host!: ElementRef<HTMLDivElement>;
  private mounted?: GunjinMount;
  ngAfterViewInit() {
    this.mounted = mountGunjin(this.host.nativeElement, createMatch("hidden-hasami", { width: 9, height: 9 }), {
      language: "en",
      material: "ivory",
      pieceStyle: "ink",
    });
  }
  ngOnDestroy() {
    this.mounted?.destroy();
  }
}
```

Mount it as usual.

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { GameComponent } from "./game.component";

void bootstrapApplication(GameComponent, { providers: [provideZonelessChangeDetection()] });
```
