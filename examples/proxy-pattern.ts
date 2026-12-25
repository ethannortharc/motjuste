interface MapArchive {
  view(sheet: number): string;
  lend(sheet: number): string;
}

class Vault implements MapArchive {
  view(sheet: number) { return `scan of sheet ${sheet}`; }
  lend(sheet: number) { return `original of sheet ${sheet}`; }
}

// Same interface as Vault, so callers cannot tell them apart
class Desk implements MapArchive {
  private vault?: Vault;
  readonly log: string[] = [];

  constructor(private readonly role: "guest" | "curator") {}

  view(sheet: number) {
    this.log.push(`view ${sheet} passed`);
    return this.open().view(sheet); // forwards to the real object
  }

  lend(sheet: number) {
    if (this.role !== "curator") { // refused here: the Vault is never called
      this.log.push(`lend ${sheet} refused`);
      throw new Error("Guests may not borrow originals");
    }
    this.log.push(`lend ${sheet} passed`);
    return this.open().lend(sheet);
  }

  private open(): Vault {
    return (this.vault ??= new Vault()); // created on first real need
  }
}

const archive: MapArchive = new Desk("guest");
console.log(archive.view(12));
try { archive.lend(40); } catch (e) { console.log((e as Error).message); }
