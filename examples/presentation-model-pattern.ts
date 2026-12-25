class Sailing {
  constructor(readonly time: string, readonly to: string,
              private capacity: number, private sold: number) {}
  get seatsLeft() { return this.capacity - this.sold; }
  sell() {
    if (this.seatsLeft === 0) throw new Error("Sailing is full");
    this.sold++;
  }
}

// Everything a screen says and does, with no reference to any screen
class SailingModel {
  private listeners: Array<() => void> = [];
  constructor(private sailing: Sailing) {}
  get title() { return `${this.sailing.time} to ${this.sailing.to}`; }
  get seatsText() {
    const n = this.sailing.seatsLeft;
    return `${n} ${n === 1 ? "seat" : "seats"} left`;
  }
  get canBook() { return this.sailing.seatsLeft > 0; }
  get buttonText() { return this.canBook ? "Book" : "Sold out"; }
  book() { this.sailing.sell(); this.listeners.forEach((draw) => draw()); }
  onChange(draw: () => void) { this.listeners.push(draw); draw(); }
}

// The view copies values out and passes taps in; phone and kiosk share one model
function bindScreen(root: HTMLElement, model: SailingModel) {
  const button = root.querySelector("button")!;
  button.onclick = () => model.book();
  model.onChange(() => {
    root.querySelector("h1")!.textContent = model.title;
    root.querySelector("p")!.textContent = model.seatsText;
    button.textContent = model.buttonText;
    button.disabled = !model.canBook;
  });
}

// The screen's behaviour is tested without a screen
const model = new SailingModel(new Sailing("14:20", "Holm", 40, 39));
model.book();
console.assert(model.buttonText === "Sold out" && !model.canBook);
