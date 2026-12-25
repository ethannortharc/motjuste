import { readFileSync } from "node:fs";
import type { Writable } from "node:stream";

interface Chart {
  title(): string;
  size(): string;
  draw(out: Writable): void;
}

class SeaChart implements Chart {
  private readonly pixels: Buffer;
  constructor(private name: string, private paper: string, file: string) {
    this.pixels = readFileSync(file); // expensive: 842 MB for Vask Strait
  }
  title() { return this.name; }
  size() { return this.paper; }
  draw(out: Writable) { out.write(this.pixels); }
}

class ChartStandIn implements Chart { // same interface as the real chart
  private real?: SeaChart;
  constructor(private name: string, private paper: string, private file: string) {}
  title() { return this.name; } // answered without the real chart
  size() { return this.paper; }
  draw(out: Writable) {
    this.real ??= new SeaChart(this.name, this.paper, this.file); // built on first use, then kept
    this.real.draw(out);
  }
}

const orrin: Chart = new ChartStandIn("Orrin Bay", "90 × 38 cm", "orrin.raw");
const vask: Chart = new ChartStandIn("Vask Strait", "90 × 38 cm", "vask.raw");
const tolm: Chart = new ChartStandIn("Tolm Reach", "90 × 38 cm", "tolm.raw");

console.error(orrin.title(), tolm.size()); // nothing loaded yet
vask.draw(process.stdout); // only this chart is ever built
