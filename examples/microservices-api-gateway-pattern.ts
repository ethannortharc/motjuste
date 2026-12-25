import express from "express";

const { SAILINGS_URL, CABINS_URL, SEA_STATE_URL, APP_KEYS = "" } = process.env;
const appKeys = new Set(APP_KEYS.split(",").filter(Boolean));

async function ask(baseUrl: string | undefined, path: string): Promise<unknown> {
  const res = await fetch(new URL(path, baseUrl), {
    signal: AbortSignal.timeout(2000),
  });
  if (!res.ok) throw new Error(`${path} answered ${res.status}`);
  return res.json();
}

const gateway = express();

// One check at the door, so no service behind it has to repeat it
gateway.use((req, res, next) => {
  if (appKeys.has(req.get("x-api-key") ?? "")) return next();
  res.status(401).json({ error: "no key" });
});

// One public route; the client never learns that three services exist
gateway.get("/trip/:id", async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  try {
    // Fan out to the private services in parallel
    const [sailing, cabin, sea] = await Promise.all([
      ask(SAILINGS_URL, `/sailings/${id}`),
      ask(CABINS_URL, `/cabins/${id}`),
      ask(SEA_STATE_URL, `/sea-state/${id}`),
    ]);
    // Join the three pieces into one answer
    res.json({ trip: req.params.id, sailing, cabin, sea });
  } catch {
    res.status(502).json({ error: "trip unavailable" });
  }
});

gateway.listen(8443);
