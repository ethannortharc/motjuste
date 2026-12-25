interface Refund {
  passenger: string;
  euros: number;
}

class Approver {
  private next?: Approver;

  constructor(private readonly role: string, private readonly limit: number) {}

  // Each handler holds a reference to the next one.
  setNext(next: Approver): Approver {
    this.next = next;
    return next;
  }

  handle(refund: Refund): string {
    if (refund.euros <= this.limit) {
      return `${this.role} approved €${refund.euros} for ${refund.passenger}`;
    }
    if (!this.next) {
      throw new Error(`Nobody can approve €${refund.euros}`);
    }
    // Not mine to decide: pass the same request along.
    return this.next.handle(refund);
  }
}

const clerk = new Approver("Ticket clerk", 50);

// The order is set here, at run time, not inside the handlers.
clerk
  .setNext(new Approver("Shift lead", 200))
  .setNext(new Approver("Harbour manager", 600))
  .setNext(new Approver("Director", Infinity));

// The sender knows only the first link, not who will decide.
console.log(clerk.handle({ passenger: "Ilse Varnholt", euros: 480 }));
// Harbour manager approved €480 for Ilse Varnholt
