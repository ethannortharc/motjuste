// 1 Coincidental: nothing links these three
export const misc = {
  vatRate: () => 0.2,
  blowHorn: () => console.log("Hoooonk"),
  parseDate: (text: string) => new Date(text),
};

// 2 Logical: a flag picks one of several unrelated bodies
export function print(kind: "ticket" | "menu" | "tides"): string {
  switch (kind) {
    case "ticket": return "Admit one, car deck B";
    case "menu": return "Fish soup, rye bread";
    case "tides": return "High water 06:40";
  }
}

// 6 Sequential: each output is the next input
const scan = (raw: string) => raw.trim().toUpperCase();
const find = (code: string) => ({ code, seat: `${code.slice(0, 1)}12` });
const issue = (found: { code: string; seat: string }) =>
  `${found.code}: seat ${found.seat}`;
export const board = (raw: string) => issue(find(scan(raw)));

// 7 Functional: every line serves one task, the fare
type Trip = { km: number; month: number; age: number };

const distance = (trip: Trip) => 4 + trip.km * 0.5;
const season = (trip: Trip) => (trip.month >= 6 && trip.month <= 8 ? 1.25 : 1);
const discount = (trip: Trip) => (trip.age < 12 ? 3 : 0);

export function fare(trip: Trip): number {
  return Math.max(0, distance(trip) * season(trip) - discount(trip));
}
