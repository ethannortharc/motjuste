// The abstraction, worded in the terms of the business rule
interface SeatStore {
  free(sailing: string): Promise<number>;
  hold(sailing: string, party: number): Promise<void>;
}

class BookCrossing {
  // High level: receives a SeatStore, never calls new SqlSeats()
  constructor(private readonly seats: SeatStore) {}

  async book(sailing: string, party: number): Promise<boolean> {
    if ((await this.seats.free(sailing)) < party) return false;
    await this.seats.hold(sailing, party);
    return true;
  }
}

// Low level: the detail depends on the same abstraction
class FakeSeats implements SeatStore {
  constructor(private readonly left: Map<string, number>) {}

  async free(sailing: string): Promise<number> {
    return this.left.get(sailing) ?? 0;
  }

  async hold(sailing: string, party: number): Promise<void> {
    this.left.set(sailing, (await this.free(sailing)) - party);
  }
}

// Only this outer line picks the detail; SqlSeats would fit here too
const crossing = new BookCrossing(new FakeSeats(new Map([["08:15", 3]])));

console.log(await crossing.book("08:15", 2)); // true
console.log(await crossing.book("08:15", 2)); // false
