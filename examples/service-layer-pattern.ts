interface Passenger { name: string; islander: boolean }
interface Sailing { id: string; departs: Date; carsBooked: number }
interface Booking { sailingId: string; passenger: string; fare: number }

interface SailingStore {
  find(id: string): Promise<Sailing>;
  addCar(booking: Booking): Promise<void>;
}

// The one place that knows the ferry's rules; it knows nothing about screens.
export class BookingService {
  constructor(private store: SailingStore, private now: () => Date) {}

  // The public operation that every caller uses.
  async bookCrossing(passenger: Passenger, sailingId: string): Promise<Booking> {
    const sailing = await this.store.find(sailingId);
    const minutesLeft = (sailing.departs.getTime() - this.now().getTime()) / 60_000;
    if (minutesLeft < 30) throw new Error("Booking has shut");
    if (sailing.carsBooked >= 24) throw new Error("The deck is full");

    const fare = passenger.islander ? 18 : 36;
    const booking = { sailingId, passenger: passenger.name, fare };
    await this.store.addCar(booking);
    return booking;
  }
}

// The phone app only asks and shows: no rule lives here.
export async function onBookTapped(
  service: BookingService, passenger: Passenger, label: HTMLElement,
) {
  const { fare } = await service.bookCrossing(passenger, "holm-0940");
  label.textContent = `€${fare}`;
}
