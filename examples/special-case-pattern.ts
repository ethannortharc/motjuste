interface House {
  bottles(): number;
  billPence(): number;
}

class Household implements House {
  constructor(private readonly order: number) {}
  bottles() { return this.order; }
  billPence() { return this.order * 90; }
}

// Same interface as Household; everything about "empty" lives here.
class VacantHouse implements House {
  bottles() { return 0; }
  billPence() { return 0; }
}

const orders = new Map([[3, 2], [5, 3], [9, 1]]);

function houseAt(no: number): House {
  const order = orders.get(no);
  // The only check: a missing order becomes an object, never undefined.
  return order === undefined ? new VacantHouse() : new Household(order);
}

function runRound(street: House[]) {
  let bottles = 0;
  let pence = 0;
  for (const house of street) {
    bottles += house.bottles(); // No "is it empty?" test here.
    pence += house.billPence();
  }
  return { bottles, pence };
}

console.log(runRound([3, 5, 7, 9].map(houseAt))); // { bottles: 6, pence: 540 }
