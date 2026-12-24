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
