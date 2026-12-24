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
