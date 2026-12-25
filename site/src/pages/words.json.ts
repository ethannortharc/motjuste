import type { APIRoute } from "astro";
import { allTerms } from "../lib/terms";
import type { Row } from "../lib/search";

/** The word list the finder loads when it is first opened. The key points are
 * left out: they did not find a single word more (scripts/search.test.mjs) and
 * were more than half of the file. */
export const GET: APIRoute = async () => {
  const rows: Row[] = (await allTerms()).map((t) => ({
    s: t.slug, e: t.en, z: t.zh, a: [...t.entry.data.aliases.map((a) => a.text), ...(t.aka ? [t.aka] : [])],
    d: [t.entry.data.definition.en ?? "", t.entry.data.definition.zh ?? ""],
    v: t.demo ? (t.demo.fluid ? 2 : 1) : 0, g: [t.group.name.en, t.group.name.zh]
  }));
  return new Response(JSON.stringify(rows), { headers: { "Content-Type": "application/json" } });
};
