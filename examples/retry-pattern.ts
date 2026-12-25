import { setTimeout as sleep } from "node:timers/promises";

class TransientError extends Error {}

async function withRetry<T>(
  operation: () => Promise<T>,
  { maxAttempts, baseDelayMs }: { maxAttempts: number; baseDelayMs: number },
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      // Only transient faults are tried again, and only up to the limit.
      if (!(error instanceof TransientError) || attempt >= maxAttempts) throw error;
      // Wait before the next attempt: 1 s, 2 s, 4 s.
      await sleep(baseDelayMs * 2 ** (attempt - 1));
    }
  }
}

async function fetchTide(): Promise<number> {
  const res = await fetch("https://gauge.example/tide", {
    signal: AbortSignal.timeout(2_000),
  }).catch((cause) => {
    throw new TransientError("gauge unreachable", { cause });
  });
  if (res.status === 503) throw new TransientError("gauge busy");
  if (!res.ok) throw new Error(`gauge replied ${res.status}`);
  const { metres } = (await res.json()) as { metres: number };
  return metres;
}

const readTide = () => withRetry(fetchTide, { maxAttempts: 4, baseDelayMs: 1_000 });

// The caller asks once and never sees the failed attempts.
console.log(`Tide now: ${await readTide()} m`);
