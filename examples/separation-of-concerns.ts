type Booking = { id: number; adults: number; children: number };

// What is kept: knows storage, not prices or tickets
class BookingStore {
  private rows = new Map<number, Booking>([
    [318, { id: 318, adults: 1, children: 1 }],
  ]);

  find(id: number): Booking {
    const row = this.rows.get(id);
    if (!row) throw new Error(`No booking ${id}`);
    return row;
  }
}

// What it costs: a pure rule, no storage and no layout
const ADULT_CENTS = 700;
const fareInCents = (b: Booking): number =>
  b.adults * ADULT_CENTS + (b.children * ADULT_CENTS) / 2;

// How it looks: receives a finished fare, never calculates one
type TicketView = (b: Booking, cents: number) => string;
const money = (cents: number): string => (cents / 100).toFixed(2);

const paperTicket: TicketView = (b, cents) =>
  `TERN ISLAND | No. ${b.id} | ${money(cents)}`;

const phoneTicket: TicketView = (b, cents) =>
  `<article><h1>Tern Island</h1><p>No. ${b.id}</p><b>${money(cents)}</b></article>`;

function issueTicket(id: number, store: BookingStore, view: TicketView): string {
  const booking = store.find(id);
  return view(booking, fareInCents(booking));
}

const store = new BookingStore();
console.log(issueTicket(318, store, paperTicket));
// Only the view is swapped; store and fare rule stay as they are
console.log(issueTicket(318, store, phoneTicket));
