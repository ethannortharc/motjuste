interface Delivery { fee(pieces: number): number }
// Polymorphism: each kind of delivery works out its own fee
class Bike implements Delivery { fee() { return 3.0; } }
class Post implements Delivery { fee(pieces: number) { return pieces * 0.9; } }

class Item {
  constructor(readonly name: string, readonly price: number, readonly qty: number) {}
  cost() { return this.price * this.qty; }
}

class Hamper {
  private items: Item[] = [];
  constructor(private delivery: Delivery) {}

  add(name: string, price: number, qty: number) {
    this.items.push(new Item(name, price, qty)); // Creator: Hamper contains the items
  }
  total() { // Information Expert: Hamper holds everything the sum needs
    const pieces = this.items.reduce((n, item) => n + item.qty, 0);
    const goods = this.items.reduce((sum, item) => sum + item.cost(), 0);
    return goods + this.delivery.fee(pieces);
  }
}

class HamperStore { // Pure Fabrication: keeps storage out of Hamper
  private saved = new Map<string, Hamper>();
  save(id: string, hamper: Hamper) { this.saved.set(id, hamper); }
}

class HamperDesk { // Controller: receives the system event, then delegates
  constructor(private store: HamperStore) {}
  placeOrder(id: string, hamper: Hamper) {
    const total = hamper.total();
    this.store.save(id, hamper);
    return total;
  }
}
