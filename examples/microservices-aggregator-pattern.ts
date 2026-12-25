import { createServer } from "node:http";

type Beds = { total: number; taken: number };
type Weather = { kelvin: number; snow: number };
type Trail = { minutes: number };
type Kitchen = { dish: string; at: number };

async function ask<T>(service: string): Promise<T> {
  const res = await fetch(`http://${service}.internal/huts/grausee/tonight`);
  if (!res.ok) throw new Error(`${service} answered ${res.status}`);
  return (await res.json()) as T;
}

const pad = (n: number) => String(n).padStart(2, "0");

async function tonight() {
  // Fan out: one incoming request becomes four parallel calls
  const [beds, weather, trail, kitchen] = await Promise.all([
    ask<Beds>("beds"),
    ask<Weather>("weather"),
    ask<Trail>("trail"),
    ask<Kitchen>("kitchen"),
  ]);
  // Combine: raw data is converted here, once, into a single reply
  return {
    bedsFree: beds.total - beds.taken,
    weather: { celsius: Math.round(weather.kelvin - 273.15), snow: weather.snow > 0 },
    walk: `${Math.floor(trail.minutes / 60)} h ${pad(trail.minutes % 60)}`,
    dinner: { dish: kitchen.dish, at: `${pad(Math.floor(kitchen.at / 60))}:${pad(kitchen.at % 60)}` },
  };
}

createServer(async (_req, res) => {
  const [status, body] = await tonight().then(
    (reply) => [200, reply] as const,
    () => [502, { error: "a service did not answer" }] as const,
  );
  res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
}).listen(8080);
