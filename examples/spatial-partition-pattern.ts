type Sheep = { name: string; x: number; y: number };

class Pasture {
  private cells = new Map<string, Set<Sheep>>();
  constructor(private readonly size: number) {}

  private index = (v: number) => Math.floor(v / this.size);
  private key = (x: number, y: number) => `${this.index(x)},${this.index(y)}`;

  add(s: Sheep): void {
    const key = this.key(s.x, s.y);
    if (!this.cells.has(key)) this.cells.set(key, new Set());
    this.cells.get(key)!.add(s); // filed under the cell it stands in
  }

  move(s: Sheep, x: number, y: number): void {
    const changed = this.key(s.x, s.y) !== this.key(x, y);
    if (changed) this.cells.get(this.key(s.x, s.y))?.delete(s);
    s.x = x;
    s.y = y;
    if (changed) this.add(s); // refiled only when it crosses a cell line
  }

  near(x: number, y: number, reach: number): Sheep[] {
    const found: Sheep[] = [];
    // opens only the cells the reach can touch, never the whole flock
    for (let cx = this.index(x - reach); cx <= this.index(x + reach); cx++)
      for (let cy = this.index(y - reach); cy <= this.index(y + reach); cy++)
        for (const s of this.cells.get(`${cx},${cy}`) ?? [])
          if (Math.hypot(s.x - x, s.y - y) <= reach) found.push(s);
    return found;
  }
}

const pasture = new Pasture(100);
const pip: Sheep = { name: "Pip", x: 535, y: 262 };
pasture.add(pip);
pasture.add({ name: "Burr", x: 425, y: 282 });
pasture.move(pip, 462, 262); // F3 -> E3
const nearDog = pasture.near(330, 255, 100); // 9 cells opened, finds Burr
