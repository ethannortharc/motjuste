interface Piano { serial: number; town: string; model: string }
interface PianoChange { before?: Piano; after?: Piano }

interface PianoTable {
  getMany(serials: number[]): Promise<Piano[]>;
}
interface TownTable {
  add(town: string, serial: number): Promise<void>;
  remove(town: string, serial: number): Promise<void>;
  serialsIn(town: string): Promise<number[]>;
}

// Runs from the piano table's change feed, a moment after each write.
export async function onPianoChanged(
  { before, after }: PianoChange,
  byTown: TownTable,
): Promise<void> {
  // Add and remove are idempotent, so a redelivered change does no harm.
  if (after) await byTown.add(after.town, after.serial);
  if (before && before.town !== after?.town) {
    await byTown.remove(before.town, before.serial);
  }
}

export async function pianosIn(
  town: string,
  byTown: TownTable,
  pianos: PianoTable,
): Promise<Piano[]> {
  // First the table keyed by town, then the rows by primary key.
  const serials = await byTown.serialsIn(town);
  const rows = await pianos.getMany(serials);
  // The town table can lag, so drop pianos that have since moved.
  return rows.filter((piano) => piano.town === town);
}
