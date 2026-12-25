interface Courier {
  deliver(cake: string): string;
}

class Cyclist implements Courier {
  deliver(cake: string): string {
    return `${cake} arrives over the bridge`;
  }
}

class Rower implements Courier {
  deliver(cake: string): string {
    return `${cake} arrives across the harbour`;
  }
}

class Bakery {
  // The bakery holds a helper; it does not extend one.
  constructor(public courier: Courier) {}

  bake(flavour: string): string {
    return `${flavour} cake`;
  }

  deliver(cake: string): string {
    return this.courier.deliver(cake); // The task is passed straight on.
  }
}

const plumrow = new Bakery(new Cyclist());
const cake = plumrow.bake("Raspberry");
console.log(plumrow.deliver(cake)); // Raspberry cake arrives over the bridge

plumrow.courier = new Rower(); // Same bakery, new helper, while running.
console.log(plumrow.deliver(cake)); // Raspberry cake arrives across the harbour
