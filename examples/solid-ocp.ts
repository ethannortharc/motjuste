interface Trip {
  adults: number;
  children: number;
  bicycles: number;
  dogs: number;
}

// The socket: every fare, present or future, fits this shape.
interface Fare {
  price(trip: Trip): number;
}

// Closed: this function never asks which kind of fare it holds.
function total(trip: Trip, fares: readonly Fare[]): number {
  let sum = 0;
  for (const f of fares) sum += f.price(trip);
  return sum;
}

const adult: Fare = { price: (trip) => trip.adults * 9 };
const child: Fare = { price: (trip) => trip.children * 4.5 };
const bicycle: Fare = { price: (trip) => trip.bicycles * 3 };

// Open: dogs come aboard as new code; total() is not edited.
const dog: Fare = { price: (trip) => trip.dogs * 2 };

const trip: Trip = { adults: 2, children: 1, bicycles: 0, dogs: 1 };
console.log(total(trip, [adult, child, bicycle, dog]).toFixed(2));
