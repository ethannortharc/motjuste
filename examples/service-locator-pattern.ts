interface Payments {
  charge(euros: number): void;
  refund(euros: number): void;
}

class CardTerminal implements Payments {
  charge(euros: number) { console.log(`charged ${euros}`); }
  refund(euros: number) { console.log(`refunded ${euros}`); }
}

interface Services { Payments: Payments }

class Registry {
  private factories: { [K in keyof Services]?: () => Services[K] } = {};
  private instances: Partial<Services> = {};

  register<K extends keyof Services>(name: K, create: () => Services[K]): void {
    this.factories[name] = create;
  }

  get<K extends keyof Services>(name: K): Services[K] {
    const kept = this.instances[name];
    if (kept) return kept; // later asks get the same instance
    const create = this.factories[name];
    if (!create) throw new Error(`No service registered as ${name}`);
    return (this.instances[name] = create()); // made on first ask, then kept
  }
}

const registry = new Registry();
registry.register("Payments", () => new CardTerminal()); // only place that names the concrete class

function sellTicket() {
  const pay = registry.get("Payments"); // the client asks; nothing is passed in
  pay.charge(24);
}

function refundTicket() {
  const pay = registry.get("Payments"); // same name, same CardTerminal
  pay.refund(24);
}
