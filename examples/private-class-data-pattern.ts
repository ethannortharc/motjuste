// The state lives in its own class, which this module does not export.
class LighthouseData {
  readonly #height: number;
  readonly #period: number;
  readonly #colour: string;

  constructor(height: number, period: number, colour: string) {
    this.#height = height; // set once, here and nowhere else
    this.#period = period;
    this.#colour = colour;
  }

  get height() { return this.#height; } // getters only, no setters
  get period() { return this.#period; }
  get colour() { return this.#colour; }
}

export class Lighthouse {
  readonly #data: LighthouseData; // the main class holds only this private reference

  constructor(height: number, period: number, colour: string) {
    this.#data = new LighthouseData(height, period, colour);
  }

  range(): string {
    const km = 3.57 * Math.sqrt(this.#data.height); // reads, never writes
    return `${Math.round(km)} km`;
  }

  flash(): string {
    return `${this.#data.colour}, every ${this.#data.period} s`;
  }
}

const skarholm = new Lighthouse(41, 10, "white");
skarholm.range(); // "23 km"
skarholm.flash(); // "white, every 10 s"
// skarholm.height = 12;  does not compile: Lighthouse has no such property
