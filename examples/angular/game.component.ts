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
