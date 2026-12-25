import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

interface Thermometer {
  read(): number;
}

class RoofThermometer implements Thermometer {
  constructor(private readonly path: string) {}
  read(): number {
    return Number(readFileSync(this.path, "utf8")) / 1000;
  }
}

class FrostAlarm {
  ringing = false;

  // Receives any Thermometer from outside; there is no `new` in this class.
  constructor(private readonly thermometer: Thermometer) {}

  check(): void {
    if (this.thermometer.read() < 0) this.ring();
  }

  private ring(): void {
    this.ringing = true;
  }
}

export function main(): void {
  // On the farm, the caller picks the real part and hands it in.
  const alarm = new FrostAlarm(new RoofThermometer("/run/farm/roof_millideg"));
  setInterval(() => alarm.check(), 60_000);
}

test("rings below zero", () => {
  const alarm = new FrostAlarm({ read: () => -3 }); // In a test, a fake fits the same slot.
  alarm.check();
  assert.equal(alarm.ringing, true);
});
