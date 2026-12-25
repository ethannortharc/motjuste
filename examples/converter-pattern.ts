interface Ticket { passenger: string; departs: string; bikes: number; fare: number }
interface ManifestLine { name: string; dep: string; cargo: string; cents: string }

class Converter<A, B> {
  // One object holds both directions, so they stay in step.
  constructor(
    readonly to: (a: A) => B,
    readonly from: (b: B) => A,
  ) {}

  // Whole lists come for free, either way.
  toAll(items: readonly A[]): B[] { return items.map((a) => this.to(a)); }
  fromAll(items: readonly B[]): A[] { return items.map((b) => this.from(b)); }
}

// The only place that knows both Ticket and ManifestLine.
const ticketManifest = new Converter<Ticket, ManifestLine>(
  (t) => ({
    name: t.passenger.replace(/^(.+) (\S+)$/, "$2/$1"),
    dep: t.departs.replace(":", ""),
    cargo: `BK${String(t.bikes).padStart(2, "0")}`,
    cents: String(Math.round(t.fare * 100)).padStart(6, "0"),
  }),
  (m) => ({
    passenger: m.name.replace(/^(.+)\/(.+)$/, "$2 $1"),
    departs: `${m.dep.slice(0, 2)}:${m.dep.slice(2)}`,
    bikes: Number(m.cargo.slice(2)),
    fare: Number(m.cents) / 100,
  }),
);

const tickets: Ticket[] = [
  { passenger: "Ada Lindqvist", departs: "07:30", bikes: 2, fare: 18.5 },
];
const manifest = ticketManifest.toAll(tickets);
const sameTickets = ticketManifest.fromAll(manifest);
