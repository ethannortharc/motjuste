interface Boat {
  engine: { beltSlackMm: number; oilOnTray: boolean };
  rigging: { brokenStrands: number };
  hull: { softPlanks: number; openSeams: number };
}

function checkEngine({ engine }: Boat, snags: string[]): void {
  if (engine.beltSlackMm > 10) snags.push("loose belt"); // adds to the list it was given
  if (engine.oilOnTray) snags.push("oil leak");
}

function checkRigging({ rigging }: Boat, snags: string[]): void {
  if (rigging.brokenStrands > 0) snags.push("frayed stay");
}

function checkHull({ hull }: Boat, snags: string[]): void {
  if (hull.softPlanks > 0) snags.push("soft plank");
  if (hull.openSeams > 0) snags.push("open seam");
}

function survey(boat: Boat): string[] {
  const snags: string[] = []; // the caller creates the only list
  checkEngine(boat, snags); // the same list goes through every check
  checkRigging(boat, snags);
  checkHull(boat, snags);
  return snags; // now holds what all three checks found
}

const marigold: Boat = {
  engine: { beltSlackMm: 14, oilOnTray: true },
  rigging: { brokenStrands: 3 },
  hull: { softPlanks: 1, openSeams: 1 },
};

const snags = survey(marigold);
console.log(snags.length === 0 ? "Fit to launch" : `${snags.length} to fix: ${snags.join(", ")}`);
