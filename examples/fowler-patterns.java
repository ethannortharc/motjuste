import java.sql.*;
import java.util.ConcurrentModificationException;

record Sailing(long id, int fareCents, int freeSeats) {}

final class Booking {
    final long id;
    final int version;
    Sailing sailing;
    int fareCents;

    Booking(long id, int version, Sailing sailing, int fareCents) {
        this.id = id; this.version = version;
        this.sailing = sailing; this.fareCents = fareCents;
    }

    void moveTo(Sailing next) { // Domain Model: the rule lives on the object, no SQL here
        if (next.freeSeats() == 0) throw new IllegalStateException("Sailing is full");
        sailing = next;
        fareCents = next.fareCents();
    }
}

final class BookingMapper { // Data Mapper: only this class knows both object and table
    void update(Connection db, Booking b) throws SQLException {
        String sql = """
            UPDATE bookings SET sailing_id = ?, fare_cents = ?, version = version + 1
            WHERE id = ? AND version = ?""";
        try (PreparedStatement st = db.prepareStatement(sql)) {
            st.setLong(1, b.sailing.id());
            st.setInt(2, b.fareCents);
            st.setLong(3, b.id);
            st.setInt(4, b.version);
            if (st.executeUpdate() == 0) // Optimistic Offline Lock: someone else saved first
                throw new ConcurrentModificationException("Booking " + b.id + " has changed");
        }
    }
}
