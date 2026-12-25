type Departure = { time: string; source: "live" | "timetable" };

const savedTimetable = ["09:10", "09:40", "10:10", "10:40"] as const;

async function liveDeparture(pier: number): Promise<Departure> {
  const res = await fetch(`https://tracker.example/piers/${pier}/next`, {
    signal: AbortSignal.timeout(800), // a slow tracker counts as a failed one
  });
  if (!res.ok) throw new Error(`Tracker answered ${res.status}`);
  const { time } = (await res.json()) as { time: string };
  return { time, source: "live" };
}

function plannedDeparture(now: string): Departure {
  const time = savedTimetable.find((t) => t >= now) ?? savedTimetable[0];
  return { time, source: "timetable" };
}

async function nextFerry(pier: number, now: string): Promise<Departure> {
  try {
    return await liveDeparture(pier);
  } catch (error) {
    console.warn("Live tracker unavailable, using timetable", error);
    return plannedDeparture(now); // local data, same shape: the board never sees the error
  }
}

const ferry = await nextFerry(4, "09:25");
console.log(`${ferry.time} (${ferry.source})`);
