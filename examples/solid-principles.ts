// Interface segregation: two small contracts, one per client
interface Warner { warn(level: number): void }
interface Serviced { service(): void }

class Bell implements Warner, Serviced {
  warn(level: number) { console.log(`Bell rings at ${level} m`); }
  service() { console.log("Bell oiled"); }
}

class Lamp implements Warner, Serviced {
  warn(level: number) { console.log(`Lamp flashes at ${level} m`); }
  service() { console.log("Lamp cleaned"); }
}

// Open/closed: added later, no class above or below was edited
class Flag implements Warner {
  warn(level: number) { console.log(`Flag waves at ${level} m`); }
}

// Single responsibility: only decides when to warn
class TideWatch {
  // Dependency inversion: relies on the contract, never on Bell or Lamp
  constructor(private readonly mark: number, private readonly warners: readonly Warner[]) {}

  check(level: number) {
    if (level <= this.mark) return;
    // Liskov substitution: every Warner works here, no type checks
    for (const warner of this.warners) warner.warn(level);
  }
}

class Caretaker {
  constructor(private readonly items: readonly Serviced[]) {}
  makeRounds() { for (const item of this.items) item.service(); }
}

const bell = new Bell();
const lamp = new Lamp();
new TideWatch(4.2, [bell, lamp, new Flag()]).check(4.5);
new Caretaker([bell, lamp]).makeRounds();
