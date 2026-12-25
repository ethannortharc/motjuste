type Cargo = "pears" | "salt" | "tea";
type Deck = Readonly<Record<Cargo, number>>;
type CargoEvent = Readonly<{
  at: string;
  type: "Loaded" | "Unloaded";
  cargo: Cargo;
  crates: number;
}>;

const emptyDeck: Deck = { pears: 0, salt: 0, tea: 0 };

function apply(deck: Deck, e: CargoEvent): Deck {
  const change = e.type === "Loaded" ? e.crates : -e.crates;
  return { ...deck, [e.cargo]: deck[e.cargo] + change };
}

class CargoLog {
  readonly #events: CargoEvent[] = [];

  append(event: CargoEvent): void {
    this.#events.push(Object.freeze({ ...event })); // only ever added, never edited
  }

  deck(until?: string): Deck {
    return this.#events
      .filter((e) => until === undefined || e.at <= until)
      .reduce(apply, emptyDeck); // state is replayed from the events, not stored
  }
}

const marrow = new CargoLog();
marrow.append({ at: "07:10", type: "Loaded", cargo: "pears", crates: 3 });
marrow.append({ at: "07:25", type: "Loaded", cargo: "salt", crates: 2 });
marrow.append({ at: "07:50", type: "Unloaded", cargo: "pears", crates: 1 });
marrow.append({ at: "08:05", type: "Loaded", cargo: "tea", crates: 4 });
marrow.append({ at: "08:30", type: "Unloaded", cargo: "salt", crates: 2 });
marrow.append({ at: "08:40", type: "Loaded", cargo: "pears", crates: 1 });

console.log(marrow.deck("08:05")); // any past moment: { pears: 2, salt: 2, tea: 4 }
console.log(marrow.deck()); // now: { pears: 3, salt: 0, tea: 4 }
