type Side = "left" | "right";

interface LatchPlate<Notch extends Side> {
  readonly serial: string;
  readonly notch: Notch;
}

interface RivetedPlate extends LatchPlate<"left"> {
  readonly rivets: 2;
}

// The pin: this nest only takes a plate whose notch is on the left.
function rivet(plate: LatchPlate<"left">): RivetedPlate {
  return { ...plate, rivets: 2 };
}

function turnRound(plate: LatchPlate<"right">): LatchPlate<"left"> {
  return { ...plate, notch: "left" };
}

function fitToGate(plate: RivetedPlate): string {
  return `Gate fitted with latch ${plate.serial}`;
}

const backwards: LatchPlate<"right"> = { serial: "HG-0417", notch: "right" };

// @ts-expect-error The slip stops here: a backwards plate does not compile.
const slip = () => rivet(backwards);

console.log(fitToGate(rivet(turnRound(backwards))));
