interface Shippable {
  cost(): number;
}

class Vase implements Shippable {
  cost(): number {
    return 40;
  }
}

abstract class Wrap implements Shippable { // same interface as what it wraps
  constructor(protected readonly inner: Shippable) {} // holds the wrapped object
  abstract cost(): number;
}

class Felt extends Wrap {
  cost(): number {
    return this.inner.cost() + 3; // forwards the call, then adds its share
  }
}

class Crate extends Wrap {
  cost(): number {
    return this.inner.cost() + 9;
  }
}

class Insurance extends Wrap {
  cost(): number {
    return this.inner.cost() + 6;
  }
}

const vase = new Vase();
const twin = new Vase();
const parcel: Shippable = new Insurance(new Crate(new Felt(vase))); // stacked at run time

console.log(parcel.cost()); // 58, asked exactly like a bare vase
console.log(twin.cost()); // 40, other instances are untouched
