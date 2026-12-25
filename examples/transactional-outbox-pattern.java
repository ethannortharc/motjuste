@Service
class BookingService {
  private final JdbcClient db;
  BookingService(JdbcClient db) { this.db = db; }

  @Transactional // both inserts commit together, or neither does
  public void book(long id, String place, String port) {
    db.sql("INSERT INTO bookings (id, place, port) VALUES (?, ?, ?)")
      .params(id, place, port).update();
    // the message is saved as a row; the broker is not called here
    db.sql("INSERT INTO outbox (booking_id, type, status) VALUES (?, 'BookingMade', 'pending')")
      .param(id).update();
  }
}

record OutboxRow(long id, long bookingId, String type) {}

@Component
class OutboxRelay {
  private final JdbcClient db;
  private final KafkaTemplate<String, String> kafka;
  OutboxRelay(JdbcClient db, KafkaTemplate<String, String> kafka) { this.db = db; this.kafka = kafka; }

  @Scheduled(fixedDelay = 500)
  @Transactional
  public void publishPending() {
    var rows = db.sql("""
        SELECT id, booking_id, type FROM outbox
        WHERE status = 'pending' ORDER BY id LIMIT 50
        FOR UPDATE SKIP LOCKED""").query(OutboxRow.class).list();
    for (var row : rows) {
      // wait for the broker to confirm before marking the row
      kafka.send("bookings", String.valueOf(row.bookingId()), row.type()).join();
      // a crash before commit sends it again, so consumers must ignore repeats
      db.sql("UPDATE outbox SET status = 'sent' WHERE id = ?").param(row.id()).update();
    }
  }
}
