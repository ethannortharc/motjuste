type HarbourEvents = {
  gale: { knots: number };
  highTide: { metres: number };
  ferryIn: { ship: string };
};
type Handlers = { [K in keyof HarbourEvents]: ((event: HarbourEvents[K]) => void)[] };

class HarbourDesk {
  private handlers: Handlers = { gale: [], highTide: [], ferryIn: [] };

  subscribe<K extends keyof HarbourEvents>(type: K, handler: Handlers[K][number]): void {
    this.handlers[type].push(handler);
  }

  publish<K extends keyof HarbourEvents>(type: K, event: HarbourEvents[K]): void {
    // The desk alone decides who hears about it: everyone who asked for this type.
    this.handlers[type].forEach((handler) => handler(event));
  }
}

const desk = new HarbourDesk();

// Listeners name the event they want, never the source it comes from.
desk.subscribe("gale", ({ knots }) => console.log(`Lamps: red, ${knots} kn`));
desk.subscribe("highTide", ({ metres }) => console.log(`Lamps: amber, ${metres} m`));
desk.subscribe("highTide", ({ metres }) => console.log(`Logbook: tide ${metres} m`));
desk.subscribe("ferryIn", ({ ship }) => console.log(`Logbook: ${ship} docked`));
desk.subscribe("ferryIn", () => console.log("Café: put the soup on"));
// Joined today: one new line, and no source or other listener changes.
desk.subscribe("ferryIn", ({ ship }) => console.log(`Bus stop: wait for ${ship}`));

// Sources report to the desk and know nobody else.
desk.publish("gale", { knots: 41 });
desk.publish("highTide", { metres: 4.2 });
desk.publish("ferryIn", { ship: "Marrow Lass" });
