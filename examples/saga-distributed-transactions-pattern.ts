type Command = { service: string; name: string };
type Step = { run: Command; undo: Command };

// Resolves once the service has committed locally; rejects if it refuses.
// Services deduplicate on (orderId, command name), so resending is safe.
type Send = (command: Command, orderId: string) => Promise<void>;

const steps: Step[] = [
  { run: { service: "warehouse", name: "ReservePiano" }, undo: { service: "warehouse", name: "ReleasePiano" } },
  { run: { service: "payments", name: "ChargeCard" }, undo: { service: "payments", name: "RefundCard" } },
  { run: { service: "transport", name: "BookVan" }, undo: { service: "transport", name: "CancelVan" } },
  { run: { service: "crane-yard", name: "HireCrane" }, undo: { service: "crane-yard", name: "ReleaseCrane" } },
];

export async function deliverPiano(orderId: string, send: Send): Promise<"delivered" | "called off"> {
  const committed: Step[] = [];

  for (const step of steps) {
    try {
      await send(step.run, orderId); // one local commit, in one service
      committed.push(step);
    } catch {
      // Earlier commits cannot be rolled back, so each gets an opposite one, last first.
      for (const done of committed.reverse()) {
        await untilAccepted(() => send(done.undo, orderId));
      }
      return "called off";
    }
  }
  return "delivered";
}

async function untilAccepted(attempt: () => Promise<void>): Promise<void> {
  for (let wait = 500; ; wait = Math.min(wait * 2, 60_000)) {
    try {
      return await attempt();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
}
