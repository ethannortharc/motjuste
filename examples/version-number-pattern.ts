import { Pool } from "pg";

type FiringPlan = { kilnId: number; peakC: number; holdMin: number; version: number };

const db = new Pool();

async function load(kilnId: number): Promise<FiringPlan> {
  const { rows } = await db.query<FiringPlan>(
    `SELECT kiln_id AS "kilnId", peak_c AS "peakC", hold_min AS "holdMin", version
       FROM firing_plan WHERE kiln_id = $1`,
    [kilnId],
  );
  if (!rows[0]) throw new Error(`No firing plan for kiln ${kilnId}`);
  return rows[0];
}

async function save(plan: FiringPlan): Promise<boolean> {
  const result = await db.query(
    `UPDATE firing_plan
        SET peak_c = $2, hold_min = $3,
            version = version + 1            -- every successful write counts up
      WHERE kiln_id = $1 AND version = $4    -- only if it is still the one we read`,
    [plan.kilnId, plan.peakC, plan.holdMin, plan.version],
  );
  return result.rowCount === 1; // 0 rows: someone else wrote first
}

export async function setHold(kilnId: number, holdMin: number): Promise<void> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const plan = await load(kilnId); // after a conflict, this picks up the other edit
    if (await save({ ...plan, holdMin })) return;
  }
  throw new Error(`Kiln ${kilnId} keeps changing, hold time not saved`);
}
