// What a word, its demo and its example must hold, before anything is built.
// Quick and without a browser; tools/check-demo.cjs looks at how a demo renders.
// node scripts/check-content.mjs [folder]: the folder that holds terms/, demos/ and sources.yaml; ours when none is given.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";
import { GROUPS } from "../src/lib/groups.ts";
import { authorsOf, coreOf, IDEAS, useOf } from "../src/lib/pieces.ts";

const root = process.argv[2] ? pathToFileURL(resolve(process.argv[2]) + "/") : new URL("../../", import.meta.url), at = (p) => new URL(p, root), read = (p) => readFileSync(at(p), "utf8").replace(/\r\n/g, "\n");
const list = (p) => (existsSync(at(p)) ? readdirSync(at(p)).filter((f) => !f.startsWith(".")).sort() : []);
const faults = [], say = (file, what) => { faults.push(`${file}: ${what}`); };
const HAN = /\p{Script=Han}/u, WIDE = /[：，。（）；、！？「」《》【】]/u;
const short = (s, n = 40) => (s.length > n ? s.slice(0, n) + "…" : s), times = (s, c) => s.split(c).length - 1;

// ---- a text: the part of a word's file below its head, or a file of terms/zh/
/** Code counts as one word, so that a list of code is not an empty list. */
const uncoded = (md, as = () => "code") => md.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`/g, as);
const ITEM = /^\s*(?:[-*+]|\d+[.)])\s/;
/** Paragraphs and list items, each on one line; a quotation keeps the > it begins with, not those of its other lines. */
const blocks = (md) => md.split(/\n\s*\n|\n(?=\s*(?:[-*+]|\d+[.)])\s)|\n(?=#{1,6} )/).map((b) => b.replace(/\n\s*>\s?/g, "\n").replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
/** Headings that the next heading of the same rank, a rule, the keywords or the end follows at once. */
const rank = (line) => line?.match(/^(#{1,6}) /)?.[1].length;
const bareHeadings = (md) => md.split("\n").filter((l) => l.trim() && !l.startsWith("*From [")).filter((l, i, all) => rank(l) && (all[i + 1] === undefined || /^(---$|Keywords: )/.test(all[i + 1]) || rank(all[i + 1]) <= rank(l)));
/** Lines that announce something which does not come. */
const unkept = (md) => md.split("\n").filter((l, i, all) => {
  if (!/[:：]\**\s*$/.test(l) || rank(l)) return false;
  if (/^\s*[^\s#>-]/.test(all[i + 1] ?? "") && !ITEM.test(all[i + 1])) return false; // the sentence goes on in the next line
  const next = all.slice(i + 1).find((x) => x.trim()) ?? "", deep = (x) => x.match(/^\s*/)[0].length;
  return !(ITEM.test(next) && (!ITEM.test(l) || deep(next) > deep(l)) || /^\s*(code|>|\|)/.test(next));
});
/** “Duration: …” under “Trigger: …”, which Markdown runs together into one line. */
const runTogether = (md) => md.split(/\n\s*\n/).find((p) => !/^\s*([>|#]|[-*+] |\d+[.)] )/.test(p) && p.split("\n").filter((l) => /^\S.{0,28}[:：] ?\S/.test(l) && !l.startsWith("*From [")).length > 1);
/** The first mark that is opened and not closed, or closed and not opened. “a)” counts something up, „…“ is a German quotation, [0, 1) a range and 12" a width. */
const PAIRS = { "(": ")", "（": "）", "[": "]", "“": "”", "「": "」", "《": "》", "„": "“" };
const open = (text) => {
  const left = [], s = text.replace(/[[(]-?(?:[\d.]+|\w|∞), ?-?(?:[\d.]+|\w|∞)[\])]/g, "");
  for (const { 0: mark, index } of s.matchAll(/[()（）[\]“”「」《》„]/g)) {
    const last = left.at(-1);
    if (last && (PAIRS[last] === mark || last === "„" && mark === "”")) left.pop();
    else if (PAIRS[mark]) left.push(mark);
    else if (mark !== ")" || !/(^|\s)[a-z0-9]{1,2}$/.test(s.slice(0, index))) return mark;
  }
  return left[0] ?? (times(s, '"') % 2 && times(s.replace(/\d"/g, ""), '"') % 2 ? '"' : undefined);
};
const quoted = (b) => (/^([-*+] +|\d+[.)] +)?>/.test(b) ? [b.replace(/^([-*+]|\d+[.)]) /, "").replace(/(^|\s)>\s?/g, " ").trim()] : [...(times(b, '"') % 2 ? [] : b.split('"').filter((_, i) => i % 2)), ...[...b.matchAll(/“([^”]*)”|「([^」]*)」/g)].map((m) => m[1] ?? m[2])]);
/** In words; two Chinese characters count as one. */
const size = (q) => q.replace(/\p{Script=Han}/gu, "").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length + Math.ceil((q.match(/\p{Script=Han}/gu) ?? []).length / 2);
/** Other people's words stay short: a sentence or two, with a name; more than that is told in our own. */
function checkQuotations(say, b) {
  const long = quoted(b).map((q) => [q, size(q)]).filter(([, n]) => n > 4), sum = long.reduce((s, [, n]) => s + n, 0), most = long.find(([, n]) => n > 30);
  if (most) say(`a quotation of ${most[1]} words ("${short(most[0])}"): say it in your own words and name the source. A text of your own, such as a prompt, goes into backticks`);
  else if (sum > 40) say(`${long.length} quotations of together ${sum} words in one paragraph ("${short(long[0][0])}"): tell most of it in your own words`);
}

/** The line above a part that was taken from another work: it reads as sources.yaml has it, for the foot of the page finds it by its address. */
function checkSources(file, md) {
  for (const l of md.split("\n").filter((l) => l.startsWith("*From "))) {
    const [, , url] = l.match(/^\*From \[([^\]]+)\]\((\S+?)\) \(([^)]+)\)\*$/) ?? [], known = url && sourceAt.get(bare(url));
    if (!url) say(file, `the line of a source is written *From [name](address) (licence)*: ${short(l, 60)}`);
    else if (!known) say(file, `the text names a source that is not in sources.yaml: ${url}`);
    else if (l !== `*From [${known.name}](${known.url}) (${known.license})*`) say(file, `the line of this source reads *From [${known.name}](${known.url}) (${known.license})*`);
  }
}

function checkText(file, md) {
  const text = uncoded(md), parts = blocks(text), seen = new Set(), codes = [];
  checkSources(file, text);
  // the same words around another piece of code are not the same paragraph
  for (const b of blocks(uncoded(md, (c) => { if (!codes.includes(c)) codes.push(c); return `code ${codes.indexOf(c)}`; }))) if (b.length > 60 && !b.startsWith("*From [")) { if (seen.has(b)) say(file, `the same paragraph twice: "${short(b)}"`); seen.add(b); }
  const tag = [...text.matchAll(/<\/?[a-z!][^>\n]*>/gi)].map((m) => m[0]).find((t) => !/^<https?:\/\/[^\s>]+>$/.test(t));
  if (tag) say(file, `HTML in the text (${short(tag, 30)}): it would be left out, write Markdown or put it in backticks`);
  if (/\]\(\s*(javascript|data|vbscript):/i.test(text)) say(file, "a link that is not a web address");
  if (/\b(src|href|allow|className)="/.test(text)) say(file, "leftovers of a page element in the text");
  if (/^\s*[-*+] *>?\s*$/m.test(text)) say(file, "a list item with nothing in it");
  for (const h of bareHeadings(text)) say(file, `a heading with nothing under it: ${h}`);
  for (const l of unkept(text)) say(file, `a line that ends in a colon, and no list, quotation or code follows: "${l.trim().slice(-60)}"`);
  for (const [, l] of text.matchAll(/^(.*\S.*)\n> /gm)) if (!l.startsWith(">")) say(file, `a line that begins with > right after "${l.slice(-30)}": a word is missing, or an empty line before a quotation`);
  const run = runTogether(text); if (run) say(file, `lines that a page shows as one: make them a list ("${short(run.replace(/\n/g, " / "), 60)}")`);
  for (const b of parts) {
    const lost = b.match(/^[-*+]\s+>\s+[\p{Ll},.;)].{0,20}|.{0,30}\b(?:to|of|on|is|for|see|with|and|the|between) >(?=\s|\)|$)|.{0,30}\s>[).,;]?$/u)?.[0];
    if (lost) say(file, `a > where a word is missing: "${lost}"`);
    const apart = b.match(/.{0,30}[\p{L}\d)] ([,;])(?=\s|$)/u); if (apart) say(file, `a space before ${apart[1]} in "${apart[0]}"`);
    const mark = open(b); if (mark) say(file, `${mark} is opened and not closed, or the other way round: "${short(b, 60)}"`);
    if (!b.startsWith(">") && quoted(b).some((q) => q !== q.trim())) say(file, `a quotation that begins or ends with a space, so a word or a mark is missing: "${short(quoted(b).find((q) => q !== q.trim()))}"`);
    checkQuotations((what) => say(file, what), b);
  }
}

// ---- the words
// a word outside the collection that is often confused with this one: a line of English, a line of Chinese, each page takes its own
const PAIR = /(### Often confused with\n\n.+\n\n)(.*\p{Script=Han}.*)/u;
const places = new Set(GROUPS.flatMap((g) => g.sections.flatMap((s) => s.domains)));
const registered = parse(read("sources.yaml")), sources = new Set(registered.map((s) => s.id)), bare = (url) => url.replace(/\/$/, ""), sourceAt = new Map(registered.filter((s) => s.url).map((s) => [bare(s.url), s]));
const FIELDS = ["*", "name", "name.zh", "name.en", "definition", "definition.zh", "definition.en", "checklist", "checklist.zh", "checklist.en", "confusables", "aliases", "snippets", "tasks", "relations", "text", "text.more", "text.checklist"];
/** Sections of a text with a source of their own. */
const PARTS = { "text.more": "More key points", "text.checklist": "Implementation checklist" };
const terms = new Map(), ids = new Map(), names = new Map(), chineseNames = new Map();
/** One of the texts of a word, or "" and a remark: YAML takes 404 for a number. */
const words = (file, what, v) => { if (v === undefined || v === null) return ""; if (typeof v === "string") return v; say(file, `${what} is not a text: put ${JSON.stringify(v)} in quotes`); return ""; };
/** A key point that ends in dots was cut; a label in quotes, “Save as…”, was not. */
const cut = (s) => /(…|\.\.\.)$/.test(s.replace(/[“"「][^“”"「」]{1,24}(…|\.\.\.)[”"」]$/, "").replace(/["”」]$/, ""));

for (const f of list("terms/").filter((f) => f.endsWith(".md"))) {
  const text = read("terms/" + f), end = text.indexOf("\n---\n", 4), file = "terms/" + f;
  if (!text.startsWith("---\n") || end < 0) { say(file, "no YAML head between two --- lines"); continue; }
  let d;
  try { d = parse(text.slice(4, end)); } catch (e) { say(file, `the YAML head does not parse: ${e.message.split("\n")[0]}`); continue; }
  if (!d || typeof d !== "object" || Array.isArray(d)) { say(file, "the YAML head holds no fields"); continue; }
  for (const k of ["domains", "checklist", "confusables", "aliases", "snippets", "tasks"]) if (d[k] && !Array.isArray(d[k])) { say(file, `${k} is a list: each entry begins with "- "`); d[k] = []; }
  for (const k of ["checklist", "confusables", "aliases", "snippets", "tasks"]) d[k] = (d[k] ?? []).filter((x, i) => (x && typeof x === "object" && !Array.isArray(x)) || say(file, `${k}: entry ${i + 1} holds no fields`));
  terms.set(d.slug, d);
  if (d.slug + ".md" !== f) say(file, `slug is ${d.slug}, the file name says ${f.slice(0, -3)}`);
  if (ids.has(d.id)) say(file, `id ${d.id} is also in ${ids.get(d.id)}`); ids.set(d.id, file);
  const own = { zh: words(file, "name.zh", d.name?.zh), en: words(file, "name.en", d.name?.en) }, def = { zh: words(file, "definition.zh", d.definition?.zh), en: words(file, "definition.en", d.definition?.en) }, n = own.en.toLowerCase();
  if (!n) say(file, "name.en is missing"); else if (names.has(n)) say(file, `the name ${own.en} is also in ${names.get(n)}`); names.set(n, file);
  if (own.zh && chineseNames.has(own.zh)) say(file, `the Chinese name ${own.zh} is also in ${chineseNames.get(own.zh)}: a page cannot tell the two apart`); chineseNames.set(own.zh, file);
  for (const x of d.domains ?? []) if (!places.has(x)) say(file, `no such domain: ${x} (site/src/lib/groups.ts lists them)`);
  for (const l of ["zh", "en"]) if (!def[l].trim()) say(file, `definition.${l} is missing`);
  if (d.checklist.length < 3) say(file, "fewer than 3 key points");
  for (const id of new Set(d.checklist.map((p) => p.id).filter((x, i, all) => all.indexOf(x) < i))) say(file, `two key points are called ${id}`);
  for (const k of ["name", "definition"]) for (const x of Object.keys(d[k] ?? {})) if (!["zh", "en"].includes(x)) say(file, `${k}.${x} is read by nothing: where a text comes from goes under provenance, as ${k}.zh or ${k}.en`);
  const others = (d.confusables ?? []).map((c) => c.term); for (const c of new Set(others.filter((x, i) => others.indexOf(x) < i))) say(file, `two entries for ${c} under confusables`);

  // Everything that a page shows, in each language: whole, and in that language alone.
  const said = (l) => [[`name.${l}`, own[l]], [`definition.${l}`, def[l]], ...(d.checklist ?? []).map((p) => [`key point ${p.id}`, words(file, `key point ${p.id}, ${l},`, p[l])]), ...(d.confusables ?? []).map((c) => [`confusable ${c.term}`, words(file, `confusable ${c.term}, ${l},`, c.boundary?.[l])]), ...(d.snippets ?? []).filter((x) => x.lang === l).map((x) => [l === "zh" ? "the Chinese snippet" : "the English snippet", words(file, "a snippet", x.text)])];
  const [chinese, english] = [said("zh"), said("en")];
  d.checklist.forEach((p, i) => { if (!chinese[i + 2][1].trim() || !english[i + 2][1].trim()) say(file, `key point ${p.id} needs both languages`); }); // name and definition stand before them
  for (const c of d.confusables ?? []) if (!c.boundary?.zh || !c.boundary?.en) say(file, `confusable ${c.term} needs a line in both languages that tells the two apart`);
  for (const [what, s] of [...chinese, ...english]) {
    if (what.startsWith("key point") && cut(s)) say(file, `${what} stops in the middle: "${s.slice(-40)}"`);
    const mark = open(uncoded(s)); if (mark) say(file, `${what}: ${mark} is opened and not closed, or the other way round`);
    if (/\b(src|href|allow|className)="/.test(uncoded(s))) say(file, `leftovers of a page element in ${what}`);
    if (!what.endsWith("snippet")) checkQuotations((fault) => say(file, `${what}: ${fault}`), uncoded(s)); // a snippet is a text of ours
  }
  for (const [what, s] of [...english, ["the text below the head (Chinese goes to terms/zh/)", text.slice(end).replace(PAIR, "$1")]]) {
    const plain = uncoded(s), sign = plain.match(WIDE)?.[0], han = plain.match(/.{0,12}\p{Script=Han}+.{0,12}/u)?.[0];
    if (han) say(file, `Chinese in English: ${what}: "${han.trim()}"`); else if (sign) say(file, `a Chinese sign in English (${sign}): ${what}`);
  }
  for (const [what, s] of chinese) if (s && what !== "name.zh" && !HAN.test(s)) say(file, `English in Chinese: ${what}`);

  // an alias is what people say, not a remark about it, half a sentence or a title with its marks
  const heard = new Map();
  for (const a of d.aliases ?? []) {
    const x = String(a.text), same = `${a.lang}:${x.toLowerCase().replace(/[^\p{L}\p{N}&+#]+/gu, " ").trim()}`;
    if (/(^|\s)([_*`])(?!\2)\S(.*\S)?\2/.test(x) || /\*\*\S.*\*\*/.test(x) || /;\s/.test(x) || open(x)) say(file, `alias "${short(x, 60)}": only what people say, no marks, no remarks, no half of a sentence`);
    if (heard.has(same)) say(file, `alias "${x}" stands there twice${heard.get(same) === x ? "" : `: "${heard.get(same)}" differs in signs or capitals only, keep one`}`); heard.set(same, x);
    // an alias in its own characters (lang: ja) is found by the search and shown on no page
    if (!["zh", "en", "ja"].includes(a.lang)) say(file, `alias ${x}: lang is zh, en or ja`); else if (a.lang === "en" && HAN.test(x)) say(file, `Chinese in an English alias: ${x}`); else if (a.lang === "zh" && !HAN.test(x) && /[A-Za-z]{2,} [A-Za-z]{2,}/.test(x)) say(file, `English in a Chinese alias: ${x}`);
  }

  // where each text comes from
  if (!d.provenance?.["*"]) say(file, 'provenance needs at least "*": the source of everything that names no other');
  for (const k of Object.keys(d.provenance ?? {})) if (!FIELDS.includes(k)) say(file, `provenance.${k}: no such field, it is one of ${FIELDS.join(", ")}`);
  for (const [k, section] of Object.entries(PARTS)) if (d.provenance?.[k] && !text.includes(`\n### ${section}\n`)) say(file, `provenance.${k} is the source of a section "${section}", which is not there`);
  const cited = [...Object.values(d.provenance ?? {}), ...["checklist", "confusables", "aliases", "snippets", "tasks"].flatMap((k) => (d[k] ?? []).map((x) => x.src).filter(Boolean))];
  if (d.upstream_key) cited.push(String(d.upstream_key).split(":")[0]);
  for (const s of new Set(cited)) if (!sources.has(s)) say(file, `source ${s} is not in sources.yaml`);
  checkText(file, text.slice(end + 5).replace(PAIR, "$1"));
}
for (const [slug, d] of terms) for (const c of [...(d.confusables ?? []).map((x) => x.term), ...Object.values(d.relations ?? {}).flat()])
  if (!terms.has(c)) say(`terms/${slug}.md`, `points to ${c}, which is not in terms/`);

for (const f of list("terms/zh/")) {
  const file = "terms/zh/" + f;
  if (!f.endsWith(".md") || !terms.has(f.slice(0, -3))) { say(file, "belongs to no term"); continue; }
  const text = read(file), foreign = blocks(uncoded(text)).find((p) => /[A-Za-z]{2,} [A-Za-z]{2,}/.test(p) && !HAN.test(p) && !p.startsWith("*From ["));
  if (foreign) say(file, `a paragraph in English: "${short(foreign)}"`);
  checkText(file, text);
}

// ---- the demos: each is written by a model or a stranger and runs in every visitor's browser
let looks = 0;
for (const f of list("demos/")) {
  const file = "demos/" + f, slug = f.replace(/\.html$/, "");
  if (!f.endsWith(".html") || !terms.has(slug)) { say(file, "belongs to no term"); continue; }
  const html = read(file), unnamed = html.replace(/xmlns(:\w+)?=(["']|%22|%27|\\")http:\/\/www\.w3\.org\/[^"'%\\]*/g, ""), authors = authorsOf(html), by = authors[0];
  if (!/^<!doctype html>/i.test(html)) say(file, "does not begin with <!doctype html>");
  if (/<(script|iframe|frame|object|embed|link|base|video|audio|portal)\b|http-equiv/i.test(html)) say(file, "script, embedded page, media or outside file");
  if (/\son[a-z]+\s*=/i.test(html.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/>[^<]*</g, "><"))) say(file, "an event attribute (on...=)");
  if (/https?:|javascript:|@import|@font-face|url\(\s*["']?\s*\/\//i.test(unnamed)) say(file, "an outside address");
  if (/data:(?!image\/svg\+xml)[a-z]+\//i.test(html)) say(file, "a data: address other than image/svg+xml");
  if (html.length > 40000) say(file, "longer than 40 KB");
  if (by === "" || by && (by.length > 60 || /[<>]/.test(by))) say(file, `the author is told as <meta name="author" content="Your name">, in 1 to 60 characters`);
  else if (by && /&#?\w+;/.test(by)) say(file, `the author ${by}: write the letters themselves, not ${by.match(/&#?\w+;/)[0]}`);
  if (authors.length > 1) say(file, `${authors.length} authors in lines of their own: one <meta name="author"> names them all`);
  if (!IDEAS.includes(terms.get(slug).type)) {
    looks++;
    if (!coreOf(html).trim()) say(file, 'no reusable style: it stands once, in <style id="core">, written exactly so');
    if (!/<\w/.test(useOf(html))) say(file, "no markup to copy: it stands once, between <!-- use:start --> and <!-- use:end -->");
  } else if (/id="core"|use:start/.test(html)) say(file, "a picture of an idea has nothing to copy: only <style id=\"scene\">");
}
// A picture for Safari carries the start of its demo's SHA-256 in its name.
for (const f of list("site/public/still/")) {
  const [, slug, hash] = f.match(/^(.+)-([0-9a-f]{8})\.jpg$/) ?? [], demo = slug && at(`demos/${slug}.html`);
  if (!demo || !existsSync(demo)) say("site/public/still/" + f, "belongs to no demo");
  else if (createHash("sha256").update(readFileSync(demo)).digest("hex").slice(0, 8) !== hash) say("site/public/still/" + f, "the demo has changed since: node tools/stills.cjs");
}
const examples = list("examples/"), shown = new Set();
for (const f of examples) {
  const slug = f.replace(/\.[^.]+$/, "");
  if (!terms.has(slug)) say("examples/" + f, "belongs to no term");
  const lines = read("examples/" + f).split("\n").filter((l) => l.trim()).length;
  if (lines < 8 || lines > 60) say("examples/" + f, `${lines} lines of code; 12 to 40 is the aim, 8 to 60 the limit`);
  if (shown.has(slug)) say("examples/" + f, "a second example for the same term"); shown.add(slug);
}
if (faults.length) { console.error(faults.join("\n") + `\n${faults.length} faults`); process.exit(1); }
console.log(`content ok: ${terms.size} terms, ${looks} looks to copy, ${examples.length} code examples`);
