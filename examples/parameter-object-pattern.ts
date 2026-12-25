// One type carries everything that used to be a separate argument.
interface CakeOrder {
  sponge: "lemon" | "almond";
  tiers: number;
  icing: "fig" | "vanilla";
  serves: number;
  pickup: Date;
  candles?: number; // Added later: no signature below had to change.
}

// Before: quote(sponge, tiers, icing, serves, pickup)
function quote(order: CakeOrder): number {
  return order.tiers * 18 + order.serves * 2.5 + (order.candles ?? 0) * 0.2;
}

function bake(order: CakeOrder): string {
  return `${order.tiers}-tier ${order.sponge} cake with ${order.icing} icing`;
}

function deliver(order: CakeOrder): string {
  // The same object travels on down the chain, whole.
  return `${bake(order)}, ${quote(order).toFixed(2)} due ${order.pickup.toISOString()}`;
}

const order: CakeOrder = {
  sponge: "lemon",
  tiers: 3,
  icing: "fig",
  serves: 40,
  pickup: new Date("2031-05-17T09:30:00Z"),
  candles: 12,
};

console.log(deliver(order));
