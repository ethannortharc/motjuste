import amqp from "amqplib";

type OrderPaid = { orderId: number; bouquet: string };
const EXCHANGE = "orders.paid";

export async function startCheckout(url: string) {
  const channel = await (await amqp.connect(url)).createChannel();
  await channel.assertExchange(EXCHANGE, "fanout", { durable: true });

  return (order: OrderPaid) => {
    // Hand the order to the broker and return: no receiver is called or awaited.
    channel.publish(EXCHANGE, "", Buffer.from(JSON.stringify(order)), {
      persistent: true,
      messageId: `order-${order.orderId}`,
    });
  };
}

export async function startReceiver(
  url: string,
  queue: "florist" | "courier" | "invoices",
  handle: (order: OrderPaid) => Promise<void>,
) {
  const channel = await (await amqp.connect(url)).createChannel();
  await channel.assertExchange(EXCHANGE, "fanout", { durable: true });
  // Each service owns a durable queue; it keeps filling while the service is offline.
  await channel.assertQueue(queue, { durable: true });
  await channel.bindQueue(queue, EXCHANGE, "");
  await channel.prefetch(1);

  await channel.consume(queue, async (msg) => {
    if (!msg) return;
    try {
      await handle(JSON.parse(msg.content.toString()) as OrderPaid);
      // Only now does the broker forget the order.
      channel.ack(msg);
    } catch {
      channel.nack(msg, false, true);
    }
  });
}
