import { Pool } from "pg";

interface Sailing {
  id: string;
  departs: string;
  version: number;
}

class StaleSailingError extends Error {}

const db = new Pool();

async function load(id: string): Promise<Sailing> {
  // Plain read: no FOR UPDATE, only the version is remembered.
  const { rows } = await db.query<Sailing>(
    "SELECT id, departs, version FROM sailing WHERE id = $1",
    [id],
  );
  if (rows.length === 0) throw new Error(`No sailing ${id}`);
  return rows[0];
}

async function save(copy: Sailing): Promise<Sailing> {
  // Check and bump the version in one atomic statement.
  const { rowCount } = await db.query(
    `UPDATE sailing SET departs = $1, version = version + 1
     WHERE id = $2 AND version = $3`,
    [copy.departs, copy.id, copy.version],
  );
  // No row matched: someone else saved first, so refuse this copy.
  if (rowCount === 0) throw new StaleSailingError(copy.id);
  return { ...copy, version: copy.version + 1 };
}

const ines = await load("last-ferry");
const tomas = await load("last-ferry");

await save({ ...ines, departs: "22:10" });
// Tomas still holds version 7, the row is now 8: this throws.
await save({ ...tomas, departs: "21:15" });
