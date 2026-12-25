type State = "free" | "held" | "sold";
type Seat = [id: string, state: State];

// Model: data and rules, no knowledge of any screen
class SeatPlan {
  private seats = new Map<string, State>([
    ["C1", "free"], ["C2", "sold"], ["C3", "sold"],
    ["C4", "free"], ["C5", "free"], ["C6", "sold"],
  ]);
  hold(id: string): boolean {
    if (this.seats.get(id) !== "free") return false;
    this.seats.set(id, "held");
    return true;
  }
  all(): Seat[] { return [...this.seats]; }
}

// View: draws what it is given and reports taps, decides nothing
class SeatMapView {
  constructor(private root: HTMLElement) {}
  onTap(handler: (id: string) => void): void {
    this.root.addEventListener("click", (event) => {
      const id = (event.target as HTMLElement).dataset.seat;
      if (id) handler(id);
    });
  }
  draw(seats: Seat[]): void {
    this.root.innerHTML = seats
      .map(([id, state]) => `<button data-seat="${id}" class="${state}">${id}</button>`)
      .join("");
  }
}

// Controller: turns a tap into a Model call, then hands the result to the View
function seatController(plan: SeatPlan, view: SeatMapView): void {
  view.onTap((id) => { if (plan.hold(id)) view.draw(plan.all()); });
  view.draw(plan.all());
}

seatController(new SeatPlan(), new SeatMapView(document.querySelector<HTMLElement>("#seats")!));
