type HarbourEvent = "ferry-arriving" | "ferry-passed";

interface Tower {
  notify(event: HarbourEvent): void;
}

class Ferry {
  constructor(private readonly tower: Tower) {} // knows the tower, never the bridge or tram
  arrive() { this.tower.notify("ferry-arriving"); }
  pass() { this.tower.notify("ferry-passed"); }
}

class Tram { stopped = false; }
class Bridge { lifted = false; }
class QuayLamps { lit = false; }

class HarbourTower implements Tower {
  readonly ferry = new Ferry(this);
  readonly tram = new Tram();
  readonly bridge = new Bridge();
  readonly lamps = new QuayLamps();

  // every rule about who reacts to whom lives here
  notify(event: HarbourEvent) {
    if (event === "ferry-arriving") {
      this.tram.stopped = true;
      this.bridge.lifted = true;
      this.lamps.lit = true;
    } else {
      this.bridge.lifted = false;
      this.tram.stopped = false;
      this.lamps.lit = false;
    }
  }
}

const harbour = new HarbourTower();
harbour.ferry.arrive(); // one call to the tower moves the tram, bridge and lamps
