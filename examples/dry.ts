// The one place the allowance is written. Changing 20 to 23 was a one-line edit.
export const FREE_BAGGAGE_KG = 23;

// Derived from the fact, never typed again.
const allowance = `${FREE_BAGGAGE_KG} kg`;

export function ticketLine(from: string, to: string): string {
  return `Day ticket, ${from} to ${to}. Bags: ${allowance}`;
}

export function boardingSign(): string {
  return `Boarding: ${allowance} free`;
}

export function phoneMessage(): string {
  return `Your trip: you can bring ${allowance} for free`;
}

export function excessAtCheckIn(weightKg: number): number {
  // The rule reads the same source as the words above.
  return Math.max(0, weightKg - FREE_BAGGAGE_KG);
}

// Once the same digits as the allowance, but a different fact: kept separate.
export const LINMOOR_PIER = 20;
