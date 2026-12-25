interface Command {
  name: string;
  run(orderId: string): Promise<void>;
  undo(orderId: string): Promise<void>;
}
interface Van { reserve(id: string): Promise<void>; release(id: string): Promise<void> }
interface Payments { charge(id: string, sum: number): Promise<void>; refund(id: string, sum: number): Promise<void> }
interface Crane { book(id: string): Promise<void>; cancel(id: string): Promise<void> }

// Each request is an object that knows its own way back.
const movePiano = (van: Van, payments: Payments, crane: Crane): Command[] => [
  { name: "reserve van", run: (id) => van.reserve(id), undo: (id) => van.release(id) },
  { name: "charge 640", run: (id) => payments.charge(id, 640), undo: (id) => payments.refund(id, 640) },
  { name: "book crane", run: (id) => crane.book(id), undo: (id) => crane.cancel(id) },
];

async function retry(action: () => Promise<void>, tries = 3): Promise<void> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await action();
    } catch (error) {
      if (attempt >= tries) throw error;
    }
  }
}

class MoveDesk {
  async execute(orderId: string, commands: Command[]): Promise<void> {
    const done: Command[] = [];
    try {
      for (const command of commands) {
        await retry(() => command.run(orderId)); // order and retries are decided only here
        done.push(command);
      }
    } catch (error) {
      for (const command of done.reverse()) {
        await retry(() => command.undo(orderId)); // compensate finished steps, last one first
      }
      throw error;
    }
  }
}
