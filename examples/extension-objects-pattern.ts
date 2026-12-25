interface LampExtensions {}

class Lamp {
  #extensions: Partial<LampExtensions> = {};
  constructor(readonly street: string) {}

  light() {
    console.log(`${this.street} is lit`);
  }
  // The only hook: the lamp stores helpers by name and knows nothing about them.
  add<K extends keyof LampExtensions>(name: K, extension: LampExtensions[K]) {
    this.#extensions[name] = extension;
  }
  get<K extends keyof LampExtensions>(name: K): LampExtensions[K] | undefined {
    return this.#extensions[name];
  }
}

// New behaviour lives in its own class and registers its own name.
class Charger {
  constructor(private readonly lamp: Lamp) {}
  charge(vehicle: string) {
    console.log(`${vehicle} is charging at ${this.lamp.street}`);
  }
}
interface LampExtensions { charger: Charger }

class Siren {
  warn() {
    console.log("Flood water rising");
  }
}
interface LampExtensions { siren: Siren }

const lamp = new Lamp("Tern Street");
lamp.add("charger", new Charger(lamp)); // attached at runtime, Lamp unchanged
lamp.light();
lamp.get("charger")?.charge("Van 12"); // the client asks by name, then uses it directly
lamp.get("siren")?.warn(); // not attached yet: undefined, so nothing happens
lamp.add("siren", new Siren());
lamp.get("siren")?.warn(); // same lamp, new behaviour
