type Wheel = { id: number; name: string; ripeOn: Date };
type Db = { query(sql: string, params: unknown[]): Promise<{ rows: Wheel[] }> };

// The shop only ever sees this: a collection of wheels.
interface Wheels {
  ripeBy(date: Date): Promise<Wheel[]>;
  find(id: number): Promise<Wheel | undefined>;
  add(wheel: Wheel): Promise<void>;
}

// Every query lives in here and nowhere else.
class SqlWheels implements Wheels {
  private readonly select = 'SELECT id, name, ripe_on AS "ripeOn" FROM wheel';
  constructor(private readonly db: Db) {}

  async ripeBy(date: Date) {
    return (await this.db.query(`${this.select} WHERE ripe_on <= $1`, [date])).rows;
  }
  async find(id: number) {
    return (await this.db.query(`${this.select} WHERE id = $1`, [id])).rows[0];
  }
  async add({ id, name, ripeOn }: Wheel) {
    await this.db.query("INSERT INTO wheel (id, name, ripe_on) VALUES ($1, $2, $3)", [id, name, ripeOn]);
  }
}

// Same interface, no database: this one is for tests.
class ListWheels implements Wheels {
  constructor(private readonly list: Wheel[] = []) {}
  async ripeBy(date: Date) { return this.list.filter((w) => w.ripeOn <= date); }
  async find(id: number) { return this.list.find((w) => w.id === id); }
  async add(wheel: Wheel) { this.list.push(wheel); }
}

// Business code takes any Wheels, so swapping storage never touches it.
async function fridayOrder(wheels: Wheels, friday: Date, count: number) {
  const ripe = await wheels.ripeBy(friday);
  if (ripe.length < count) throw new Error(`Only ${ripe.length} wheels are ripe`);
  return ripe.slice(0, count);
}
