// One small interface per client role, instead of a single KilnOps
interface Firing { load(pots: string[]): void; fire(target: number): void; unload(): string[] }
interface Monitoring { readTemp(): number; onOverheat(alarm: (temp: number) => void): void }
interface Servicing { calibrate(offset: number): void; swapCoil(slot: number): void }

// The kiln really does all three jobs, so no method is empty or throws
class Kiln implements Firing, Monitoring, Servicing {
  private pots: string[] = [];
  private heat = 20;
  private offset = 0;
  private coilHours = [900, 900];
  private alarms: ((temp: number) => void)[] = [];

  load(pots: string[]) { this.pots = [...pots]; }
  fire(target: number) {
    this.heat = target;
    if (this.readTemp() > 1300) this.alarms.forEach(alarm => alarm(this.readTemp()));
  }
  unload() { return this.pots.splice(0); }
  readTemp() { return this.heat + this.offset; }
  onOverheat(alarm: (temp: number) => void) { this.alarms.push(alarm); }
  calibrate(offset: number) { this.offset = offset; }
  swapCoil(slot: number) { this.coilHours[slot] = 0; }
}

class StudioApp {
  constructor(private kiln: Firing) {} // cannot see calibrate()
  glaze(pots: string[]) { this.kiln.load(pots); this.kiln.fire(1240); return this.kiln.unload(); }
}
class AlarmPanel {
  constructor(kiln: Monitoring) { // cannot see calibrate()
    kiln.onOverheat(temp => console.warn(`Too hot: ${temp} °C`));
  }
}
class RepairTablet {
  constructor(private kiln: Servicing) {} // the only client a new calibrate() reaches
  service() { this.kiln.swapCoil(0); this.kiln.calibrate(-4); }
}
