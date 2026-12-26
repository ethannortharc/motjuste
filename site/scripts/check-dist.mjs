// The built site: every link leads somewhere, every page keeps to the policy in
// public/_headers, and nothing private or half-finished went in.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { ALWAYS, EVENTS } from "../src/lib/said.ts";
import { build, search } from "../src/lib/search.ts";
import { foreign } from "./language.mjs";

const dist = "dist", faults = [], say = (f, w) => faults.push(`${f}: ${w}`);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(dist), have = new Set(files.map((f) => f.slice(dist.length)));
const there = (p) => have.has(p) || have.has(p.replace(/\/$/, "") + "/index.html") || have.has(p + ".html");
const pages = files.filter((f) => f.endsWith(".html") && !f.startsWith("dist/demo/"));
const ids = new Map();
const idsOf = (f) => ids.get(f) ?? (ids.set(f, new Set([...readFileSync(f, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))), ids.get(f));

for (const f of pages) {
  const html = readFileSync(f, "utf8"), markup = html.replace(/<pre[\s\S]*?<\/pre>/g, "");
  if (/<style[\s>]/.test(markup) || /\sstyle="/.test(markup)) say(f, "a style inside the page, which the policy blocks");
  for (const m of markup.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) if (m[2].trim() || !/\ssrc="\//.test(m[1])) say(f, "a script inside the page, which the policy blocks");
  if (/\son[a-z]+="/.test(markup)) say(f, "an event attribute");
  if ((markup.match(/<h1[\s>]/g) ?? []).length !== 1) say(f, "not exactly one h1");
  if (!html.includes("© 2026 Ethan H.B. Zhou")) say(f, "no copyright line");
  // what the page tells of its use, the Worker must know (src/lib/said.ts)
  const root = html.match(/<html[^>]*>/)[0], of = (name) => root.match(new RegExp(`\\sdata-${name}="([^"]*)"`))?.[1] ?? "", path = f.slice(dist.length).replace(/index\.html$/, "");
  if (!f.endsWith("404.html") && !f.endsWith("404/index.html") && !(ALWAYS.page.test(of("page")) && ALWAYS.language.test(of("lang")) && ALWAYS.path.test(path))) say(f, "a page that would not be counted");
  for (const [, name] of markup.matchAll(/\sdata-copy="([^"]*)"/g)) if (!EVENTS.copied.what.test(name)) say(f, `a copy that would not be counted: ${name}`);
  for (const [, name] of markup.matchAll(/<button[^>]*\sdata-look="([^"]*)"/g)) if (!EVENTS["look chosen"].look.test(name)) say(f, `a look that would not be counted: ${name}`);
  if (/>\s*(undefined|NaN|null)\s*<|\[object Object\]/.test(markup)) say(f, "“undefined” or the like in the text");
  for (const [, url] of markup.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)) {
    if (/^(https:|mailto:|data:)/.test(url)) continue;
    if (/^http:/.test(url)) { say(f, `not https: ${url}`); continue; }
    const [path, hash] = url.split("#"), to = path || f.slice(dist.length);
    if (!there(to)) { say(f, `leads nowhere: ${url}`); continue; }
    if (hash) { const target = [to, to.replace(/\/$/, "") + "/index.html"].map((x) => dist + x).find((x) => existsSync(x) && statSync(x).isFile()); if (!idsOf(target).has(hash)) say(f, `no such place on the page: ${url}`); }
  }
  for (const [, slug] of markup.matchAll(/\sdata-demo="([^"]+)"/g)) if (!have.has(`/demo/${slug}.html`)) say(f, `no demo ${slug}`);
}
// the README in each language: it leads to pages of the site in that language and to files that are here, and one finds what it says one finds
const ix = build(JSON.parse(readFileSync("dist/words.json", "utf8")));
for (const [f, chinese, beside] of [["README.md", false, ["[中文](README.zh.md)", "[CONTRIBUTING.en.md](CONTRIBUTING.en.md)"]], ["README.zh.md", true, ["[English](README.md)", "[CONTRIBUTING.md](CONTRIBUTING.md)"]]]) {
  const text = readFileSync(`../${f}`, "utf8"), links = [...text.matchAll(/\]\(([^)\s]+)\)|\s(?:href|src|srcset)="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
  for (const url of links) {
    const to = new URL(url, "file:///"), ours = to.host === "motjuste.ethanhbzhou.com";
    if (!["https:", "file:"].includes(to.protocol) || (ours ? !there(to.pathname) : to.protocol === "file:" && !existsSync(`..${to.pathname}`))) say(f, `leads nowhere: ${url}`);
    if (ours && /^\/zh(\/|$)/.test(to.pathname) !== chinese) say(f, `a page in the other language: ${url}`);
  }
  for (const link of beside) if (!text.includes(link)) say(f, `without ${link}`);
  const finds = [...text.matchAll(/^\| ([^|`]+) \| \[([^\]]+)\]\(https:\/\/[^/]+(?:\/zh)?\/terms\/([^/]+)\/\)\s*\|\s*$/gm)];
  if (finds.length !== 4) say(f, `${finds.length} examples of what one finds, not 4`);
  for (const [, query, name, slug] of finds) { const [first] = search(ix, query, 14); if (first?.s !== slug || name !== (chinese ? first.z : first.e)) say(f, `“${query}” finds ${first?.s} first, not ${name}`); }
}
const long = readdirSync("../terms/zh").filter((f) => f.endsWith(".md")).length;
let shown = 0;
for (const f of pages) {
  const html = readFileSync(f, "utf8"), chinese = f.startsWith("dist/zh/");
  for (const what of foreign(html, chinese)) say(f, what);
  if (chinese && html.includes("更多说明")) shown++;
}
for (const f of files.filter((x) => /\.(html|js|json|css|xml|txt)$/.test(x))) if (/\/Users\/[a-z]+\/|100\.\d+\.\d+\.\d+:/.test(readFileSync(f, "utf8"))) say(f, "an address of the machine it was built on");
const zh = pages.filter((f) => f.startsWith("dist/zh/")).length, en = pages.length - zh;
if (shown !== long) say("dist/zh", `${shown} pages with a longer Chinese text, ${long} files in terms/zh/`);
if (zh !== en) say(dist, `${zh} Chinese pages, ${en} English ones`);
if (!files.some((f) => f.startsWith("dist/demo/"))) say("dist/demo", "no demos at all");
if (faults.length) { console.error(faults.slice(0, 60).join("\n") + `\n${faults.length} faults`); process.exit(1); }
console.log(`site ok: ${pages.length} pages, ${files.filter((f) => f.startsWith("dist/demo/")).length} demos, ${Math.round(files.reduce((n, f) => n + statSync(f).size, 0) / 1e6)} MB`);
