type LevelObserver = (metres: number) => void;

class TideGauge {
  private readonly observers = new Set<LevelObserver>();
  private metres = 3.1;

  subscribe(observer: LevelObserver): () => void {
    this.observers.add(observer); // the gauge knows only "something that takes a level"
    return () => {
      this.observers.delete(observer); // anyone can leave at runtime
    };
  }

  set level(metres: number) {
    if (metres === this.metres) return;
    this.metres = metres;
    for (const notify of [...this.observers]) notify(metres); // one change, everyone told
  }
}

const HIGH_WATER = 4;
const gauge = new TideGauge();

gauge.subscribe((m) => console.log("Floodgate:", m >= HIGH_WATER ? "shut" : "open"));
gauge.subscribe((m) => console.log("09:40 ferry:", m >= HIGH_WATER ? "cancelled" : "sails"));
gauge.subscribe((m) => console.log("Beacon:", m >= HIGH_WATER ? "lit" : "dark"));
const unplugCafe = gauge.subscribe((m) => console.log("Café terrace at", m, "m"));

unplugCafe(); // the café hears nothing from here on
gauge.level = 4.2; // floodgate, ferry board and beacon all react
