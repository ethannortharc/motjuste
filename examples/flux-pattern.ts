type Action = { type: "SEAT_PICKED"; seat: string };

class Dispatcher {
  private handlers: Array<(action: Action) => void> = [];
  register(handler: (action: Action) => void) { this.handlers.push(handler); }
  dispatch(action: Action) { this.handlers.forEach((handle) => handle(action)); } // every store gets every action
}
const dispatcher = new Dispatcher();

class Store<T> {
  private listeners: Array<() => void> = [];
  constructor(private state: T, reduce: (state: T, action: Action) => T) {
    dispatcher.register((action) => {
      this.state = reduce(this.state, action); // the only place state changes
      this.listeners.forEach((notify) => notify());
    });
  }
  get(): T { return this.state; } // views can read, there is no setter
  subscribe(listener: () => void) { this.listeners.push(listener); }
}

const seats = new Store<readonly string[]>(["A4"], (picked, action) =>
  action.type === "SEAT_PICKED" ? [...picked, action.seat] : picked);
const price = new Store<number>(9, (total, action) =>
  action.type === "SEAT_PICKED" ? total + 9 : total);

const buttons = document.querySelectorAll<HTMLButtonElement>("button[data-seat]");
const total = document.querySelector<HTMLOutputElement>("#total")!;

function render() {
  buttons.forEach((b) => { b.disabled = seats.get().includes(b.dataset.seat!); });
  total.textContent = `€${price.get()}`;
}

buttons.forEach((b) => b.addEventListener("click", () =>
  dispatcher.dispatch({ type: "SEAT_PICKED", seat: b.dataset.seat! }))); // the view only sends an action
seats.subscribe(render); // a store change re-renders the view
price.subscribe(render);
render();
