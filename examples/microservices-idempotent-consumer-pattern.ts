import type { Pool } from "pg";

interface OrderPlaced {
  orderId: number; // 417, the same on every delivery
  cake: string;
}

export async function onOrderPlaced(
  db: Pool,
  order: OrderPlaced,
  ack: () => Promise<void>,
): Promise<void> {
  const tx = await db.connect();
  try {
    await tx.query("BEGIN");

    // Claim the order: the primary key on order_id lets only one delivery in.
    const claim = await tx.query(
      "INSERT INTO handled_orders (order_id) VALUES ($1) ON CONFLICT DO NOTHING",
      [order.orderId],
    );

    // A repeat inserts no row, so nothing more is baked.
    if (claim.rowCount === 1) {
      await tx.query(
        "INSERT INTO bake_jobs (order_id, cake) VALUES ($1, $2)",
        [order.orderId, order.cake],
      );
    }

    // The claim and the bake job are saved together or not at all.
    await tx.query("COMMIT");
  } catch (err) {
    await tx.query("ROLLBACK");
    throw err;
  } finally {
    tx.release();
  }

  // Acknowledge first deliveries and repeats alike, so the queue stops resending.
  await ack();
}
