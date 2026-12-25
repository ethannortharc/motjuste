type Signals = {
  FogRising: { visibilityM: number };
  TideHigh: { levelM: number };
  ShipDocked: { berth: number };
};
type Listener<K extends keyof Signals> = (signal: Signals[K]) => void;

class HarbourChannel {
  private listeners: { [K in keyof Signals]: Listener<K>[] } = {
    FogRising: [], TideHigh: [], ShipDocked: [],
  };

  subscribe<K extends keyof Signals>(type: K, listener: Listener<K>): void {
    this.listeners[type].push(listener);
  }

  publish<K extends keyof Signals>(type: K, signal: Signals[K]): void {
    // The channel picks receivers by message type, never by sender
    for (const listener of this.listeners[type]) listener(signal);
  }
}

const channel = new HarbourChannel();
const logbook: string[] = [];

// Listeners name the signals they care about, not who sends them
channel.subscribe("FogRising", ({ visibilityM }) => console.log(`Foghorn on, ${visibilityM} m`));
channel.subscribe("TideHigh", ({ levelM }) => console.log(`Lock gate shut at ${levelM} m`));
channel.subscribe("ShipDocked", ({ berth }) => console.log(`Crane to berth ${berth}`));

// The logbook joins later; no sender has to change
channel.subscribe("FogRising", (s) => logbook.push(`fog ${s.visibilityM} m`));
channel.subscribe("TideHigh", (s) => logbook.push(`tide ${s.levelM} m`));
channel.subscribe("ShipDocked", (s) => logbook.push(`ship at berth ${s.berth}`));

// Senders know only the channel
channel.publish("FogRising", { visibilityM: 180 });
channel.publish("TideHigh", { levelM: 4.2 });
channel.publish("ShipDocked", { berth: 4 });
