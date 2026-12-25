type Topic = "order.placed" | "paid" | "baked" | "delivered";
interface Order { id: string; item: string; cardToken: string; address: string }

interface Broker {
  publish(topic: Topic, order: Order): Promise<void>;
  subscribe(topic: Topic, service: string, handle: (order: Order) => Promise<void>): void;
}

export function startPayments(broker: Broker, charge: (cardToken: string) => Promise<void>) {
  // Payments picks its own trigger; the shop never calls it
  broker.subscribe("order.placed", "payments", async (order) => {
    await charge(order.cardToken);
    await broker.publish("paid", order); // announces the outcome, addressed to no one
  });
}

export function startKitchen(broker: Broker, bake: (item: string) => Promise<void>) {
  // Same event, independent reaction, in parallel with Payments
  broker.subscribe("order.placed", "kitchen", async (order) => {
    await bake(order.item);
    await broker.publish("baked", order);
  });
}

export function startCourier(broker: Broker, ride: (address: string) => Promise<void>) {
  const heard = new Map<string, Set<Topic>>();

  for (const topic of ["paid", "baked"] as const) {
    broker.subscribe(topic, "courier", async (order) => {
      const news = (heard.get(order.id) ?? new Set<Topic>()).add(topic);
      heard.set(order.id, news);
      if (news.size < 2) return; // the "wait for both" rule lives here, not in a coordinator
      heard.delete(order.id);
      await ride(order.address);
      await broker.publish("delivered", order);
    });
  }
}
