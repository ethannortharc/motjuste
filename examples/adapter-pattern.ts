interface Oven {
  heatTo(celsius: number): void;
}

class GasOven {
  turnDial(mark: number): void {
    console.log(`Dial at gas mark ${mark}`);
  }
}

const GAS_MARKS: ReadonlyArray<[celsius: number, mark: number]> = [
  [150, 2], [160, 3], [180, 4], [190, 5], [200, 6], [220, 7],
];

// Has the interface the app expects, and wraps the oven that lacks it
class GasOvenAdapter implements Oven {
  constructor(private readonly gasOven: GasOven) {}

  heatTo(celsius: number): void {
    const entry = GAS_MARKS.find(([degrees]) => degrees >= celsius);
    if (!entry) throw new RangeError(`No gas mark for ${celsius} °C`);
    this.gasOven.turnDial(entry[1]); // heatTo(180) becomes turnDial(4)
  }
}

function bakeRyeLoaf(oven: Oven): void {
  oven.heatTo(180);
}

bakeRyeLoaf(new GasOvenAdapter(new GasOven()));
