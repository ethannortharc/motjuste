interface Cheese { pricePerKg: number; months: number; isLastCut: boolean }
interface Cut { cheese: Cheese; kg: number }
interface Order { buyer: string; cuts: Cut[] }

class Counter {
  constructor(
    private stock: { remove(cuts: Cut[]): void },
    private printer: { receipt(order: Order, total: number): void },
    private mailer: { thank(buyer: string): void },
  ) {}

  // Long Method: prices, adds delivery, updates stock, prints, mails. Try Extract Method.
  checkout(order: Order): number {
    let total = 0;
    for (const { cheese, kg } of order.cuts) {
      // Feature Envy: this block only asks Cheese about itself. Try Move Method.
      let price = cheese.pricePerKg * kg;
      if (cheese.months > 18) price *= 1.2;
      if (cheese.isLastCut) price *= 0.8;
      total += price;
    }
    // Magic Number: free-delivery limit and fee, both unnamed. Try Extract Constant.
    if (total < 40) total += 6.5;

    this.stock.remove(order.cuts);
    this.printer.receipt(order, total);
    this.mailer.thank(order.buyer);
    return total;
  }
}
