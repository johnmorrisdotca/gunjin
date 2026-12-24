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
