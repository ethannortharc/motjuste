type Currency = "EUR" | "JPY";

class Money {
  // Amount and currency travel together; the amount is whole minor units, never a float.
  constructor(
    readonly minorUnits: bigint,
    readonly currency: Currency,
  ) {}

  add(other: Money): Money {
    this.assertSameCurrency(other);
    // Arithmetic returns a new object; neither operand changes.
    return new Money(this.minorUnits + other.minorUnits, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.minorUnits - other.minorUnits, this.currency);
  }

  private assertSameCurrency(other: Money): void {
    // Mixed currencies are refused instead of silently added.
    if (this.currency !== other.currency) {
      throw new TypeError(`Convert ${other.currency} to ${this.currency} first`);
    }
  }
}

const cabin = new Money(8450n, "EUR");
const bicycle = new Money(1225n, "EUR");
const noodles = new Money(800n, "JPY");

const fareTotal = cabin.add(bicycle); // 9675 whole cents, EUR
fareTotal.add(noodles); // throws TypeError: Convert JPY to EUR first
