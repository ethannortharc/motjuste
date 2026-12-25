type TideEvent = "high" | "low";
type Reading = { metres: number; at: string };
type Listener = (reading: Reading) => void | Promise<void>;

class TideGauge {
  // The sign-up list: one set of anonymous listeners per event.
  private readonly slots: Record<TideEvent, Set<Listener>> = {
    high: new Set(),
    low: new Set(),
  };

  on(event: TideEvent, listener: Listener): () => void {
    this.slots[event].add(listener); // subscribe to one specific event
    return () => { this.slots[event].delete(listener); }; // unsubscribe
  }

  measure(reading: Reading): void {
    if (reading.metres >= 4) this.announce("high", reading);
    else if (reading.metres <= 1) this.announce("low", reading);
  }

  private announce(event: TideEvent, reading: Reading): void {
    for (const listener of this.slots[event]) {
      // Delivered later, each on its own; the gauge never waits for a reply.
      Promise.resolve().then(() => listener(reading)).catch(console.error);
    }
  }
}

const gauge = new TideGauge();
gauge.on("high", ({ at }) => console.log(`${at} lock gate opens its doors`));
gauge.on("high", ({ at }) => console.log(`${at} ferry sets sail`));
gauge.on("high", ({ at }) => console.log(`${at} café takes in its chairs`));
gauge.on("low", ({ at }) => console.log(`${at} oyster farm starts picking`));

gauge.measure({ metres: 4.0, at: "06:12" }); // three are told, the oyster farm is not
console.log("gauge keeps measuring"); // prints first
