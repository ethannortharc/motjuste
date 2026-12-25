import assert from "node:assert/strict";

type Kind = "foot" | "bike" | "car";

function ticketBefore(kind: Kind, km: number, metres: number, night: boolean): string {
  let price = 0, deck = "";
  switch (kind) {
    case "foot": price = 4; break;
    case "bike": price = night ? 0 : 4 + km / 4; break;
    case "car": price = 7 + 2 * km; break;
  }
  switch (kind) {
    case "foot": deck = "A"; break;
    case "bike": deck = "B"; break;
    case "car": deck = metres > 6 ? "C" : "B"; break;
  }
  return `${kind}, deck ${deck}, €${price.toFixed(2)}`;
}

// Long Parameter List -> Introduce Parameter Object
interface Trip { kind: Kind; km: number; metres: number; night: boolean }

// Long Function -> Extract Function: price() and deck()
interface Traveller { price(trip: Trip): number; deck(trip: Trip): string }

// Repeated Switches -> Replace Conditional with Polymorphism
class Foot implements Traveller { price() { return 4; } deck() { return "A"; } }
class Bike implements Traveller {
  price({ km, night }: Trip) { return night ? 0 : 4 + km / 4; } // free at night: a bug, noted for later
  deck() { return "B"; }
}
class Car implements Traveller {
  price({ km }: Trip) { return 7 + 2 * km; }
  deck({ metres }: Trip) { return metres > 6 ? "C" : "B"; }
}
const travellers: Record<Kind, Traveller> = { foot: new Foot(), bike: new Bike(), car: new Car() };

function ticket(trip: Trip): string {
  const traveller = travellers[trip.kind];
  return `${trip.kind}, deck ${traveller.deck(trip)}, €${traveller.price(trip).toFixed(2)}`;
}

// Run after every step: the observable result stays the same
for (const kind of ["foot", "bike", "car"] as const) for (const night of [false, true])
  assert.equal(ticket({ kind, km: 12, metres: 4, night }), ticketBefore(kind, 12, 4, night));
