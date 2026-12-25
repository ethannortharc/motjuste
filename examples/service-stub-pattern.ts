import { test } from "node:test";
import assert from "node:assert/strict";

interface TideService {
  tideAt(time: string): Promise<number>;
}

class HarbourTides implements TideService {
  async tideAt(time: string): Promise<number> {
    const res = await fetch(`https://tides.example/height?time=${encodeURIComponent(time)}`);
    if (!res.ok) throw new Error(`Tide lookup failed: ${res.status}`);
    const body = (await res.json()) as { metres: number };
    return body.metres;
  }
}

// Same interface as HarbourTides, but the answer is fixed and local.
class CannedTides implements TideService {
  async tideAt(_time: string): Promise<number> {
    return 2.4;
  }
}

class FerryPlanner {
  private readonly tides: TideService;

  constructor(tides: TideService) {
    this.tides = tides;
  }

  async canSail(time: string, depthNeeded: number): Promise<boolean> {
    return (await this.tides.tideAt(time)) >= depthNeeded;
  }
}

test("the 06:00 ferry sails when the tide covers its draught", async () => {
  // Plugged in where production passes new HarbourTides().
  const planner = new FerryPlanner(new CannedTides());
  assert.equal(await planner.canSail("06:00", 2.0), true);
});
