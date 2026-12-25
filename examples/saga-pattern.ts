import { payments, cabins, ferries, guides } from "./services";
import { retry } from "./retry";

type Trip = { id: string; people: number; cabin: number; euros: number };
type Step = {
  run: (trip: Trip) => Promise<void>;
  undo: (trip: Trip) => Promise<void>;
};

// Every step is a local transaction paired with the action that undoes it.
const steps: Step[] = [
  { run: (t) => payments.charge(t.id, t.euros), undo: (t) => payments.refund(t.id) },
  { run: (t) => cabins.hold(t.id, t.cabin), undo: (t) => cabins.free(t.id) },
  { run: (t) => ferries.reserve(t.id, t.people), undo: (t) => ferries.release(t.id) },
  { run: (t) => guides.book(t.id), undo: (t) => guides.cancel(t.id) },
];

export async function bookTrip(trip: Trip): Promise<"booked" | "undone"> {
  const done: Step[] = [];
  try {
    for (const step of steps) {
      await step.run(trip);
      done.push(step);
    }
    return "booked";
  } catch {
    // One step failed: compensate the finished ones, newest first.
    for (const step of done.reverse()) {
      // Undo is idempotent per trip id, so it is safe to retry until it succeeds.
      await retry(() => step.undo(trip));
    }
    return "undone";
  }
}

await bookTrip({ id: "trip-418", people: 2, cabin: 7, euros: 480 });
