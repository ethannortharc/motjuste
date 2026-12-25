/**
 * Finds words from a loose description, in the visitor's browser. What is typed
 * stays there, but for the words of a search that finds nothing (scripts/find.ts).
 * Chinese is matched by pairs of characters, English by word stems; rare pieces
 * weigh more than common ones.
 */
export interface Row {
  s: string;          // slug
  e: string; z: string; // names
  a: string[];        // other ways to say it
  d: [string, string]; // definition, en and zh
  v: 0 | 1 | 2;       // demo: none, board, fluid
  g: [string, string]; // group name, en and zh
}
interface Doc { row: Row; full: string[]; own: string[]; other: string[]; f: Map<string, number> }
export interface Index { docs: Doc[]; post: Map<string, [number, number][]>; idf: Map<string, number> }

const STOP = new Set("a an the of to in on for with and or that this it is are be as by from at into like want i my you your some something kind one its their them they when so each can just make look looks".split(" "));
const ZH_STOP = /[的了吗呢吧啊着过把被那这种个样是有我你想要用做]/g;
export const flat = (s: string) => s.normalize("NFKC").toLowerCase();
function stem(w: string): string {
  if (w.length > 5) w = w.replace(/(ations?|ings?|edly|ed|ly|ness|ments?)$/, "");
  if (w.length > 3) w = w.replace(/ies$/, "y").replace(/(?<=[sxz]|ch|sh)es$/, "").replace(/(?<![su])s$/, "");
  return w.length > 4 ? w.replace(/e$/, "") : w;
}
export function pieces(text: string): string[] {
  const s = flat(text), out: string[] = [];
  for (const w of s.match(/[a-z0-9]+/g) ?? []) if (!STOP.has(w)) out.push(stem(w));
  for (const run of s.match(/[\u3400-\u9fff]+/g) ?? []) {
    for (const part of run.replace(ZH_STOP, " ").split(" ")) {
      if (part.length === 1) out.push(part);
      for (let i = 0; i + 1 < part.length; i++) out.push(part.slice(i, i + 2));
    }
  }
  return out;
}
const FIELD = { name: 5, alias: 3.4, def: 2.2 }, MOST = 7;
/** "流程画布（节点画布）" is also found as either half. */
const halves = (n: string) => { const m = /^(.+?)\s*\((.+)\)$/.exec(n); return m ? [n, m[1], m[2]] : [n]; };

export function build(rows: Row[]): Index {
  const post = new Map<string, [number, number][]>(), idf = new Map<string, number>();
  const docs = rows.map((row, i) => {
    const f = new Map<string, number>();
    // Said again in another alias a piece counts a little more, but never twice as much.
    const add = (text: string, w: number) => { for (const k of new Set(pieces(text))) { const was = f.get(k); f.set(k, was ? Math.min(MOST, Math.max(was, w) + 0.25 * Math.min(w, was)) : w); } };
    add(`${row.e} ${row.z} ${row.s.replace(/-/g, " ")}`, FIELD.name);
    for (const a of row.a) add(a, FIELD.alias);
    add(row.d.join(" "), FIELD.def);
    for (const [k, w] of f) { if (!post.has(k)) post.set(k, []); post.get(k)!.push([i, w]); }
    return { row, f, full: [row.e, row.z].map(flat), own: [...new Set([row.e, row.z, row.s.replace(/-/g, " ")].map(flat).flatMap(halves))], other: row.a.map(flat) };
  });
  for (const [k, l] of post) idf.set(k, Math.log(1 + (docs.length - l.length + 0.5) / (l.length + 0.5)));
  return { docs, post, idf };
}

export function search(ix: Index, query: string, limit = 12): Row[] {
  const q = flat(query).trim();
  if (!q) return [];
  const want = [...new Set(pieces(q))], score = new Map<number, number>(), hits = new Map<number, number>();
  for (const k of want) {
    // the last English word may be half typed
    const keys = ix.post.has(k) ? [k] : /^[a-z]{2,}$/.test(k) ? [...ix.post.keys()].filter((x) => x.startsWith(k)).slice(0, 12) : [];
    for (const key of keys) for (const [i, w] of ix.post.get(key)!) {
      score.set(i, (score.get(i) ?? 0) + w * ix.idf.get(key)! * (key === k ? 1 : 0.6));
      hits.set(i, (hits.get(i) ?? 0) + 1);
    }
  }
  const exact = new Map<number, number>(); // asked for by its very name, or half of it: comes first whatever else fits
  ix.docs.forEach((doc, i) => {
    let best = 0;
    for (const [n, name] of [...doc.own, ...doc.other].entries()) {
      const own = n < doc.own.length ? 1 : 0.8;
      if (name === q) { best = Math.max(best, 90 * own); if (own === 1) exact.set(i, doc.full.includes(q) ? 2 : 1); }
      else if (name.startsWith(q)) best = Math.max(best, 34 * own * Math.min(1, 0.4 + q.length / name.length));
      else if (q.length > 1 && name.includes(q)) best = Math.max(best, 20 * own * Math.min(1, 0.4 + q.length / name.length));
      else if (name.length > 2 && q.includes(name)) best = Math.max(best, 24 * own);
    }
    if (best) score.set(i, (score.get(i) ?? 0) + best);
  });
  const n = Math.max(1, want.length);
  return [...score]
    .map(([i, s]) => [i, s * (0.55 + 0.45 * Math.min(1, (hits.get(i) ?? n) / n))] as const)
    .sort((a, b) => (exact.get(b[0]) ?? 0) - (exact.get(a[0]) ?? 0) || b[1] - a[1] || ix.docs[a[0]].row.s.localeCompare(ix.docs[b[0]].row.s))
    .slice(0, limit)
    .map(([i]) => ix.docs[i].row);
}
