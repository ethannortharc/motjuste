import assert from "node:assert/strict";

interface BookingView {
  showWarning(text: string): void;
}

class SeatModel {
  constructor(private free: number) {}
  reserve(seats: number): number {
    if (seats > this.free) throw new RangeError("Not enough seats");
    this.free -= seats;
    return this.free;
  }
}

class BookingPresenter {
  // Knows the view only as an interface, so any view can be plugged in
  constructor(private view: BookingView, private model: SeatModel) {}

  tapBook(seats: number): void {
    const left = this.model.reserve(seats);
    // The decision lives here: a raw number becomes words for the screen
    if (left < 5) this.view.showWarning(`Only ${left} left`);
  }
}

class KioskView implements BookingView {
  constructor(private root: HTMLElement, model: SeatModel) {
    const presenter = new BookingPresenter(this, model);
    // The view forwards the tap and decides nothing
    root.querySelector("button")!.addEventListener("click", () => presenter.tapBook(2));
  }
  showWarning(text: string): void {
    this.root.querySelector("output")!.textContent = text;
  }
}

// The test swaps the kiosk for a fake view: no screen needed
const shown: string[] = [];
const fakeView: BookingView = { showWarning: (text) => { shown.push(text); } };
new BookingPresenter(fakeView, new SeatModel(5)).tapBook(2);
assert.deepEqual(shown, ["Only 3 left"]);
