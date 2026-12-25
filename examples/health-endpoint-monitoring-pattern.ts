import express from "express";
import { setTimeout as delay } from "node:timers/promises";
import { bookings, payments, seats } from "./services.js";

const checks: Record<string, () => Promise<unknown>> = {
  readBooking: () => bookings.readOne(),
  cardPayments: () => payments.ping(),
  freeSeats: () => seats.countFree(),
};

async function run(name: string, check: () => Promise<unknown>) {
  const started = performance.now();
  // A dependency that hangs counts as down, so the probe always gets a reply.
  const limit = delay(2000, undefined, { ref: false }).then(() => {
    throw new Error("no answer in 2 s");
  });
  try {
    await Promise.race([check(), limit]);
    return { name, ok: true, ms: Math.round(performance.now() - started) };
  } catch (err) {
    return { name, ok: false, error: err instanceof Error ? err.message : "failed" };
  }
}

const app = express();

// Harbourwatch, outside the app, calls this address every 30 seconds.
app.get("/health", async (_req, res) => {
  // The checks run now, on request, against the real dependencies.
  const results = await Promise.all(
    Object.entries(checks).map(([name, check]) => run(name, check)),
  );
  const healthy = results.every((result) => result.ok);
  // The status code is the verdict; the body says which part is down.
  res
    .status(healthy ? 200 : 503)
    .set("Cache-Control", "no-store")
    .json({ status: healthy ? "up" : "down", checks: results });
});

app.listen(8080);
