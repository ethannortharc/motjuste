import { DatabaseSync } from "node:sqlite";
import { appendFileSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

interface Seed { name: string; sow: string }
interface SeedDao { findAll(): Seed[]; save(seed: Seed): void }
interface StorageFactory { seedDao(): SeedDao } // every storage type offers the same factory

class SqlSeedDao implements SeedDao {
  constructor(private db: DatabaseSync) {}
  findAll() { return this.db.prepare("SELECT name, sow FROM seed").all() as unknown as Seed[]; }
  save(s: Seed) { this.db.prepare("INSERT INTO seed (name, sow) VALUES (?, ?)").run(s.name, s.sow); }
}
class DocsSeedDao implements SeedDao {
  constructor(private dir: string) {}
  findAll() { return readdirSync(this.dir).map((f): Seed => JSON.parse(readFileSync(`${this.dir}/${f}`, "utf8"))); }
  save(s: Seed) { writeFileSync(`${this.dir}/${s.name}.json`, JSON.stringify(s)); }
}
class CsvSeedDao implements SeedDao {
  constructor(private file: string) {}
  findAll() {
    const rows = readFileSync(this.file, "utf8").trim().split("\n").slice(1);
    return rows.map((row): Seed => { const [name, sow] = row.split(","); return { name, sow }; });
  }
  save(s: Seed) { appendFileSync(this.file, `${s.name},${s.sow}\n`); }
}

const factories = { // one concrete factory per storage type
  sql: { seedDao: () => new SqlSeedDao(new DatabaseSync("seeds.db")) },
  docs: { seedDao: () => new DocsSeedDao("seeds") },
  csv: { seedDao: () => new CsvSeedDao("seeds.csv") },
} satisfies Record<string, StorageFactory>;

class SowingPlanner {
  constructor(private seeds: SeedDao) {} // knows the interface, never the storage
  sowIn(month: string) { return this.seeds.findAll().filter(s => s.sow === month).map(s => s.name); }
}

const storage = (process.env.STORAGE ?? "docs") as keyof typeof factories; // the only switch
const planner = new SowingPlanner(factories[storage].seedDao());
console.log(planner.sowIn("Mar"));
