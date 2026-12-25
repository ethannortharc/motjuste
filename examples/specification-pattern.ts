interface Wheel { id: string; months: number; medal: boolean; cracked: boolean }

abstract class Specification<T> {
  abstract isSatisfiedBy(item: T): boolean;

  // Combining specifications yields another specification
  and(other: Specification<T>): Specification<T> {
    return new Where<T>(x => this.isSatisfiedBy(x) && other.isSatisfiedBy(x));
  }
  or(other: Specification<T>): Specification<T> {
    return new Where<T>(x => this.isSatisfiedBy(x) || other.isSatisfiedBy(x));
  }
  not(): Specification<T> {
    return new Where<T>(x => !this.isSatisfiedBy(x));
  }
}

class Where<T> extends Specification<T> {
  constructor(private readonly test: (item: T) => boolean) { super(); }
  isSatisfiedBy(item: T): boolean { return this.test(item); }
}

// One business rule per object
const aged = new Where<Wheel>(w => w.months >= 12);
const medal = new Where<Wheel>(w => w.medal);
const cracked = new Where<Wheel>(w => w.cracked);

const readyToSell = aged.or(medal).and(cracked.not());

// The same rule, reused in three places
const shopWindow = (wheels: Wheel[]) => wheels.filter(w => readyToSell.isSatisfiedBy(w));
const cellarList = (wheels: Wheel[]) => wheels.filter(w => readyToSell.not().isSatisfiedBy(w));

function takeOrder(wheel: Wheel): string {
  if (!readyToSell.isSatisfiedBy(wheel)) throw new Error(`Wheel ${wheel.id} is not ready to sell`);
  return `Wheel ${wheel.id} ordered`;
}
