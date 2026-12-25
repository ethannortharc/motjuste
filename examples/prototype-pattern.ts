interface Streamer {
  colour: string;
  pattern: string;
  fins: string[];
  clone(): Streamer;
}

class CarpStreamer implements Streamer {
  constructor(
    public colour: string,
    public pattern: string,
    public fins: string[],
  ) {}

  clone(): CarpStreamer {
    // Copy the current state; the fins get their own array, so nothing is shared
    return new CarpStreamer(this.colour, this.pattern, [...this.fins]);
  }
}

// The client knows only the interface, never the concrete class
function makeSet(original: Streamer): Streamer[] {
  const jade = original.clone();
  jade.colour = "jade";

  const striped = original.clone();
  striped.pattern = "stripes";

  const finned = original.clone();
  finned.fins.push("back", "belly"); // changes this copy, not the original

  return [jade, striped, finned];
}

const original = new CarpStreamer("indigo", "scales", ["side"]);
const copies = makeSet(original);

console.log(copies.map((c) => c.fins.length)); // [1, 1, 3]
console.log(original.fins.length); // still 1
