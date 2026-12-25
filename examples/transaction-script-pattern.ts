import type { Pool } from "pg";

const LATE_FEE_PER_HOUR = 9;

// One request, one procedure: everything "return a kayak" means is in here.
export async function returnKayak(pool: Pool, kayak: number, now: Date) {
  const db = await pool.connect();
  try {
    await db.query("BEGIN");

    // Read: plain rows, no Rental object with behaviour.
    const { rows: [rental] } = await db.query(
      `SELECT id, due_at FROM rentals
        WHERE kayak = $1 AND back_at IS NULL FOR UPDATE`,
      [kayak],
    );

    // Check: the rule sits in the procedure.
    if (!rental) throw new Error(`Kayak ${kayak} is not out on rental`);

    // Calculate: so does the arithmetic.
    const msLate = now.getTime() - rental.due_at.getTime();
    const fee = Math.max(0, Math.ceil(msLate / 3_600_000)) * LATE_FEE_PER_HOUR;

    // Write: the same procedure stores the outcome.
    await db.query("UPDATE rentals SET back_at = $1 WHERE id = $2", [now, rental.id]);
    if (fee > 0) {
      await db.query("INSERT INTO charges (kayak, fee) VALUES ($1, $2)", [kayak, fee]);
    }

    await db.query("COMMIT");
    return { kayak, toPay: fee };
  } catch (err) {
    await db.query("ROLLBACK");
    throw err;
  } finally {
    db.release();
  }
}
