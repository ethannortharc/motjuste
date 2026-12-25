const LIMIT = 5;
const WINDOW_MS = 10_000;

const counters = new Map<string, { windowStart: number; count: number }>();

export function handleTideRequest(req: Request, now = Date.now()): Response {
  const key = req.headers.get("x-api-key"); // e.g. "kiosk-7"
  if (!key) return new Response("Missing API key", { status: 401 });

  const windowStart = now - (now % WINDOW_MS);
  let counter = counters.get(key);

  // A new window has begun for this key: its count starts again at 0
  if (!counter || counter.windowStart !== windowStart) {
    counter = { windowStart, count: 0 };
    counters.set(key, counter);
  }

  // Limit reached: refuse before the tide service does any work
  if (counter.count >= LIMIT) {
    const waitSeconds = Math.ceil((windowStart + WINDOW_MS - now) / 1000);
    return new Response("Too Many Requests", {
      status: 429,
      headers: { "Retry-After": String(waitSeconds) },
    });
  }

  counter.count += 1; // one of the five openings is now used
  return Response.json(readTide());
}

function readTide() {
  return { station: "Saltmere", heightMetres: 2.4 };
}
