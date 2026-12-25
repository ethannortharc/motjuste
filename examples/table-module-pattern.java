import java.sql.SQLException;
import java.util.NoSuchElementException;
import javax.sql.DataSource;

// One instance serves the whole berths table; no object stands for a single row.
final class Berths {
    private static final int EUROS_PER_METRE_NIGHT = 2;
    private final DataSource db;

    Berths(DataSource db) { this.db = db; }

    // The caller names the row by its key; the object holds no row state.
    int fee(int berth) throws SQLException {
        return EUROS_PER_METRE_NIGHT * queryInt(
            "SELECT metres * nights FROM berths WHERE berth = ?", berth);
    }

    // Rules that span many rows live in the same object.
    int owed() throws SQLException {
        return EUROS_PER_METRE_NIGHT * queryInt(
            "SELECT COALESCE(SUM(metres * nights), 0) FROM berths WHERE NOT paid");
    }

    int nights() throws SQLException {
        return queryInt("SELECT COALESCE(SUM(nights), 0) FROM berths");
    }

    // SQL never leaves this class.
    private int queryInt(String sql, int... args) throws SQLException {
        try (var con = db.getConnection(); var stmt = con.prepareStatement(sql)) {
            for (int i = 0; i < args.length; i++) stmt.setInt(i + 1, args[i]);
            try (var rs = stmt.executeQuery()) {
                if (!rs.next()) throw new NoSuchElementException("No such berth");
                return rs.getInt(1);
            }
        }
    }
}
