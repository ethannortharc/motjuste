import org.springframework.jdbc.core.JdbcTemplate;

record Seed(String name, int packets) {
    Seed lendOne() { return new Seed(name, packets - 1); }
}
interface SeedDao { // all that business code ever sees of storage
    Seed find(String name);
    void save(Seed seed);
    void update(Seed seed);
    void delete(String name);
}

class SqlSeedDao implements SeedDao { // SQL lives only in here; a JSON version could replace it
    private final JdbcTemplate db;
    SqlSeedDao(JdbcTemplate db) { this.db = db; }
    public Seed find(String name) {
        return db.queryForObject("SELECT name, packets FROM seeds WHERE name = ?",
            (row, i) -> new Seed(row.getString("name"), row.getInt("packets")), name);
    }
    public void save(Seed seed) {
        db.update("INSERT INTO seeds (name, packets) VALUES (?, ?)", seed.name(), seed.packets());
    }
    public void update(Seed seed) {
        db.update("UPDATE seeds SET packets = ? WHERE name = ?", seed.packets(), seed.name());
    }
    public void delete(String name) {
        db.update("DELETE FROM seeds WHERE name = ?", name);
    }
}

class LendingDesk {
    private final SeedDao seeds; // depends on the interface, never on SqlSeedDao
    LendingDesk(SeedDao seeds) { this.seeds = seeds; }
    void lend(String name) {
        var seed = seeds.find(name);
        if (seed.packets() > 0)
            seeds.update(seed.lendOne());
    }
}
