class TideClock {
  isHigh(at: Date): boolean { return at.getHours() % 12 < 6; }
}
class FareTable {
  price(route: string): number { return route === "island" ? 12 : 8; }
}

interface Services { tides: TideClock; fares: FareTable }

class Locker {
  private readonly items = new Map<keyof Services, Services[keyof Services]>();

  add<K extends keyof Services>(name: K, item: Services[K]): void {
    if (this.items.has(name)) throw new Error(`"${name}" is already in the locker`);
    this.items.set(name, item); // one shared object is kept under each name
  }

  get<K extends keyof Services>(name: K): Services[K] {
    const item = this.items.get(name); // looked up by name, never created here
    if (!item) throw new Error(`Nothing called "${name}" in the locker`);
    return item as Services[K];
  }
}

const locker = new Locker(); // the one place everybody knows

// Start-up is the only code that creates the objects.
locker.add("tides", new TideClock());
locker.add("fares", new FareTable());

// Callers know a name, not a constructor; both get the same TideClock.
const ticketDesk = () => (locker.get("tides").isHigh(new Date()) ? "Boarding" : "Wait");
const captain = () => (locker.get("tides").isHigh(new Date()) ? "Cast off" : "Hold");
const timetable = () => `Island: ${locker.get("fares").price("island")}`;

console.log(ticketDesk(), captain(), timetable());
