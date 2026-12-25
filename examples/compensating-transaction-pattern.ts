type Undo = () => Promise<void>;

async function bookTrip(trip: Trip): Promise<"booked" | "undone"> {
  const undos: Undo[] = [];

  try {
    // Each step registers its own undo first: a call that times out may still have worked.
    undos.push(() => ferry.releaseSeat(trip.id));
    await ferry.holdSeat(trip.id, trip.sailing);

    undos.push(() => cabins.cancel(trip.id));
    await cabins.book(trip.id, trip.nights);

    undos.push(() => cards.refund(trip.id));
    await cards.charge(trip.id, trip.price);

    await guides.book(trip.id, trip.nights); // throws NoGuideFree
    return "booked";
  } catch {
    // Undo newest first. Every undo is idempotent, so it can be retried safely.
    for (const undo of undos.reverse()) {
      await retry(undo, { attempts: 5 });
    }
    return "undone";
  }
}

class Ferry {
  constructor(private db: Database) {}

  async releaseSeat(tripId: string): Promise<void> {
    // Removes only this trip's hold; never writes back the old seat count,
    // so seats sold to others in the meantime stay sold.
    await this.db.query("DELETE FROM seat_holds WHERE trip_id = $1", [tripId]);
  }
}
