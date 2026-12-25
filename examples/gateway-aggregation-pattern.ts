import express from "express";

type Sailing = { departs: string };
type Seats = { left: number };
type Weather = { sea: "calm" | "choppy" | "rough" };
type Fare = { euros: number };

async function ask<T>(service: string, island: string): Promise<T> {
  const url = `http://${service}.internal/${encodeURIComponent(island)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(800) });
  if (!res.ok) throw new Error(`${service} answered ${res.status}`);
  return (await res.json()) as T;
}

const gateway = express();

// The phone makes this one request over the slow network.
gateway.get("/trip/:island", async (req, res) => {
  const { island } = req.params;

  // Fan out: four calls at once, all inside the data centre.
  const [sailing, seats, weather, fare] = await Promise.all([
    ask<Sailing>("timetable", island),
    ask<Seats>("seats", island),
    ask<Weather>("weather", island),
    ask<Fare>("fares", island),
  ]);

  // Join: four answers leave as one reply.
  res.json({
    departs: sailing.departs,
    seatsLeft: seats.left,
    sea: weather.sea,
    fareEuros: fare.euros,
  });
});

gateway.listen(8080);
