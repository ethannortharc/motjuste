type Order = { weightKg: number; postcode: string };
type Label = { tracking: string };

// The one interface the shop's code depends on.
interface Shipping {
  ship(order: Order): Promise<Label>;
}

// The only class that knows Tarnpost's URL, session header, XML and reply codes.
class TarnpostShipping implements Shipping {
  constructor(private readonly session: string) {}

  async ship(order: Order): Promise<Label> {
    const grams = Math.round(order.weightKg * 1000);
    const res = await fetch("https://api.tarnpost.example/v3/CNSGMT.do", {
      method: "POST",
      headers: { "X-SESS": this.session, "Content-Type": "application/xml" },
      body: `<CNSGMT><WT U="G">${grams}</WT><SVC>D2D_07</SVC><PCD>${order.postcode}</PCD></CNSGMT>`,
    });
    const reply = await res.text();
    const tracking = /^RC=00;TRK=(\w+)/.exec(reply)?.[1];
    if (!tracking) throw new Error(`Shipping failed: ${reply}`);
    return { tracking }; // Tarnpost's reply leaves here as the shop's own Label.
  }
}

// Same interface, no network: takes the real one's place in tests.
class FakeShipping implements Shipping {
  async ship(): Promise<Label> {
    return { tracking: "TP7731" };
  }
}

async function checkout(order: Order, shipping: Shipping): Promise<string> {
  const label = await shipping.ship(order); // No trace of Tarnpost here.
  return `Your pot is on its way: ${label.tracking}`;
}
