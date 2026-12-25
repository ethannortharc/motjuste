import { expect, test } from "vitest";
import { scan, type Ticket } from "./gate";

const TODAY = "2031-06-14";

// The only place a test ticket is built; every call returns a fresh object.
const TicketMother = {
  valid: (): Ticket => ({
    route: "Varn-Holm",
    seat: "14C",
    sails: TODAY,
    paid: true,
    scannedAt: null,
  }),
  // Each named state changes only what makes it different.
  expired: (): Ticket => ({ ...TicketMother.valid(), sails: "2031-06-13" }),
  used: (): Ticket => ({ ...TicketMother.valid(), scannedAt: "09:40" }),
};

test("opens the gate", () => {
  // The test names the state it needs and skips the setup.
  expect(scan(TicketMother.valid(), TODAY).gate).toBe("open");
});

test("keeps the gate shut", () => {
  expect(scan(TicketMother.expired(), TODAY).gate).toBe("shut");
});

test("rejects a second scan", () => {
  expect(scan(TicketMother.used(), TODAY).reason).toBe("already scanned");
});
