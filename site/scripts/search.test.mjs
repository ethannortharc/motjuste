// The finder against the questions in ../eval/lookup.jsonl: everyday wordings
// that do not use the term's own name.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { parse } from "yaml";
import { build, pieces, search } from "../src/lib/search.ts";

const dir = new URL("../../terms/", import.meta.url);
const rows = readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
  const d = parse(readFileSync(new URL(f, dir), "utf8").split("\n---", 1)[0].replace(/^---\n/, ""));
  return { s: d.slug, e: d.name.en, z: d.name.zh ?? d.name.en, a: (d.aliases ?? []).map((a) => a.text), d: [d.definition.en ?? "", d.definition.zh ?? ""], v: 0, g: ["", ""] };
});
const ix = build(rows);
const asked = readFileSync(new URL("../../eval/lookup.jsonl", import.meta.url), "utf8").trim().split("\n").map((l) => JSON.parse(l));
const rate = (lang, k) => { const q = asked.filter((x) => x.lang === lang); return q.filter((x) => search(ix, x.query, 12).slice(0, k).some((r) => r.s === x.expect)).length / q.length; };

test("everyday wordings find the word", () => {
  const got = Object.fromEntries(["zh", "en"].flatMap((l) => [1, 5].map((k) => [`${l} top ${k}`, rate(l, k)])));
  console.log(got);
  assert.ok(got["zh top 1"] >= 0.8 && got["en top 1"] >= 0.8, JSON.stringify(got));
  assert.ok(got["zh top 5"] >= 0.93 && got["en top 5"] >= 0.93, JSON.stringify(got));
});
test("a name finds its own word first", () => {
  const n = (s) => s.normalize("NFKC").toLowerCase(), same = (name) => rows.filter((r) => [r.e, r.z].some((x) => n(x) === n(name))).length; // two words may share a name
  const miss = rows.flatMap((r) => [r.e, r.z].filter((name) => !search(ix, name, 12).slice(0, same(name)).some((x) => x.s === r.s)).map((name) => `${r.s}: ${name}`));
  assert.deepEqual(miss, []);
  assert.equal(search(ix, "斜体", 1)[0].s, "italic"); // and not oblique, 倾斜体（斜体）
  assert.equal(search(ix, "节点式画布", 1)[0].s, "node-based-editor"); // the half in brackets
});
test("text is cut into stems and pairs, and the limit holds", () => {
  assert.deepEqual(pieces("大小不一的网格"), ["大小", "小不", "不一", "网格"]);
  assert.deepEqual(pieces("The rounded Buttons"), ["round", "button"]);
  assert.deepEqual([1, 3, 12].map((n) => search(ix, "layout", n).length), [1, 3, 12]);
});
test("half a word and odd input do no harm", () => {
  assert.equal(search(ix, "glassmorph", 1)[0].s, "glassmorphism");
  assert.equal(search(ix, "液态玻璃", 1)[0].s, "liquid-glass");
  for (const q of ["", " ", "((", "\\", "的", "🙂", "a".repeat(2000), "的".repeat(500)]) search(ix, q);
});
