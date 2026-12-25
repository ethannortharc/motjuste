import { getCollection, type CollectionEntry } from "astro:content";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";
import { GROUPS, type Group, type Section } from "./groups";
import type { Lang } from "./i18n";
import { authorOf, coreOf, IDEAS, useOf } from "./pieces";

type Entry = CollectionEntry<"terms">;
export interface Demo {
  html: string;
  /** Re-arranges itself for a phone; a board is a fixed 1280x800 picture. */
  fluid: boolean;
  /** The part to copy: its style and its smallest markup. Empty for a picture of an idea. */
  css: string;
  markup: string;
  /** Who made it, when it was not the model: <meta name="author"> in the file. */
  by?: string;
}
export interface Example { lang: string; code: string }
export interface Term {
  slug: string; en: string; zh: string; entry: Entry;
  /** Latin letters that stood in brackets behind the Chinese name: 自动提示工程师（APE）. */
  aka: string;
  /** The long text of the Chinese page, terms/zh/<slug>.md. */
  zhBody?: CollectionEntry<"zh">;
  group: Group; section: Section; demo?: Demo; example?: Example;
}

const ROOT = resolve(process.cwd(), "..");
const DEMOS = resolve(ROOT, "demos");

/** examples/<slug>.<ext>: a pattern as a short piece of real code. */
const examples = new Map<string, string>(existsSync(resolve(ROOT, "examples")) ? readdirSync(resolve(ROOT, "examples")).map((f) => [f.replace(/\.[^.]+$/, ""), f]) : []);
const readExample = (slug: string): Example | undefined => {
  const f = examples.get(slug);
  return f === undefined ? undefined : { lang: f.split(".").pop()!, code: readFileSync(resolve(ROOT, "examples", f), "utf8").trimEnd() };
};

/** The common indent goes, so that a copied fragment starts at the margin. */
export function dedent(text: string): string {
  const lines = text.replace(/\t/g, "  ").replace(/^\s*\n|\s+$/g, "").split("\n");
  const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
  return lines.map((l) => l.slice(Number.isFinite(pad) ? pad : 0)).join("\n");
}

export function readDemo(slug: string, type: string): Demo | undefined {
  const file = resolve(DEMOS, slug + ".html");
  if (!existsSync(file)) return undefined;
  const html = readFileSync(file, "utf8");
  const [css, markup] = IDEAS.includes(type) ? ["", ""] : [coreOf(html), useOf(html)];
  return { html, fluid: false, css: dedent(css), markup: dedent(markup), by: authorOf(html) || undefined };
}

let all: Promise<Term[]> | undefined;
export const allTerms = () => (all ??= load());

async function load(): Promise<Term[]> {
  const place = new Map<string, [Group, Section]>();
  for (const g of GROUPS) for (const s of g.sections) for (const d of s.domains) place.set(d, [g, s]);
  const zhBodies = new Map((await getCollection("zh")).map((e) => [e.id, e]));
  const list = (await getCollection("terms")).map((entry): Term => {
    const d = entry.data;
    let at = d.domains.map((x) => place.get(x)).find(Boolean);
    if (!at) throw new Error(`${d.slug}: no place in the menu for ${d.domains.join(", ")} (src/lib/groups.ts)`);
    const demo = readDemo(d.slug, d.type);
    if (demo) demo.fluid = !["art", "graphic"].includes(at[1].id);
    const [zh, aka] = chinese(d.name.zh ?? d.name.en);
    return { slug: d.slug, en: d.name.en, zh, aka, zhBody: zhBodies.get(d.slug), entry, group: at[0], section: at[1], demo, example: readExample(d.slug) };
  });
  // Two words with one Chinese name keep the letters that tell them apart.
  const count = new Map<string, number>(); for (const t of list) count.set(t.zh, (count.get(t.zh) ?? 0) + 1);
  for (const t of list) if (t.aka && count.get(t.zh)! > 1) { t.zh += `（${t.aka}）`; t.aka = ""; }
  const known = new Set(list.map((t) => t.slug));
  for (const slug of zhBodies.keys()) if (!known.has(slug)) throw new Error(`terms/zh/${slug}.md belongs to no term`);
  for (const t of list) for (const c of t.entry.data.confusables)
    if (!known.has(c.term)) throw new Error(`${t.slug}: confusable ${c.term} is not in terms/`);
  return list.sort((a, b) => a.en.localeCompare(b.en, "en"));
}

export const bySlug = async () => new Map((await allTerms()).map((t) => [t.slug, t]));

const HAN = /[\u3400-\u9fff]/;
/** A page speaks one language: on the Chinese pages the English name stands in one place, under its own heading. */
function chinese(full: string): [string, string] {
  const m = full.match(/^(.+?)\s*[（(]([^（）()]+)[）)]$/);
  return m && HAN.test(m[1]) && !HAN.test(m[2]) ? [m[1], m[2]] : [full, ""];
}
/** The English names of a word, for the Chinese page. */
export const english = (t: Term) => [t.en, t.aka].filter((x, i) => x && (i === 0 ? x !== t.zh : !t.en.toLowerCase().includes(x.toLowerCase())));

const plain = (s: string) => s.replace(/[*`]/g, "");
export const name = (t: Term, lang: Lang) => (lang === "zh" ? t.zh : t.en);
/** “后台管理布局（中后台布局）” → the name, and what stands in brackets behind it. */
export const parted = (t: Term, lang: Lang): [string, string] => {
  const m = name(t, lang).match(/^(.+?)\s*[（(]([^（）()]+)[）)]$/);
  return m ? [m[1], m[2]] : [name(t, lang), ""];
};
export const definition = (t: Term, lang: Lang) => {
  const d = t.entry.data.definition;
  return plain((lang === "zh" ? d.zh || d.en : d.en || d.zh) ?? "");
};
export const points = (t: Term, lang: Lang) =>
  t.entry.data.checklist.map((p) => plain((lang === "zh" ? p.zh || p.en : p.en || p.zh) ?? "")).filter(Boolean);

/** What to tell an AI or a designer: the written snippet, or name plus points. */
export function brief(t: Term, lang: Lang): string {
  const own = t.entry.data.snippets.find((s) => s.lang === lang);
  if (own) return own.text;
  return lang === "zh" ? `使用${t.zh}（${t.en}）：${points(t, "zh").join("；")}。` : `Use ${t.en}: ${points(t, "en").join("; ")}.`;
}

/** “Often confused with” text of a lookalike that has no entry of its own. */
export function looseLookalike(t: Term, lang: Lang): string {
  const m = (t.entry.body ?? "").match(/### Often confused with\n\n(.+)\n\n(.+)/);
  return m ? (lang === "zh" ? m[2] : m[1]) : "";
}
/** Whether the page of this language has a longer text. */
export const hasBody = (t: Term, lang: Lang) => (lang === "zh" ? t.zhBody?.body ?? "" : t.entry.body ?? "").replace(/### Often confused with\n\n.+\n\n.+/, "").trim() !== "";

export interface Source { id: string; name: string; name_en?: string; author_en?: string; kind: string; url?: string; license?: string; license_url?: string; author?: string; note?: string }
let sources: Source[] | undefined;
export const allSources = () => (sources ??= parse(readFileSync(resolve(ROOT, "sources.yaml"), "utf8")) as Source[]);
/** The sources a term draws on, imported ones first. */
export function sourcesOf(t: Term): Source[] {
  const { provenance, checklist, aliases, confusables, snippets } = t.entry.data, ids = new Set(Object.values(provenance));
  for (const c of [...checklist, ...aliases, ...confusables, ...snippets]) if (c.src) ids.add(c.src);
  // a part of the text taken from another work has a line of its own above it: *From [name](address) (licence)*
  for (const [, url] of `${t.entry.body ?? ""}\n${t.zhBody?.body ?? ""}`.matchAll(/^\*From \[[^\]]+\]\((\S+?)\)/gm)) for (const s of allSources()) if (s.url === url) ids.add(s.id);
  return allSources().filter((s) => ids.has(s.id)).sort((a, b) => Number(a.kind === "ai-draft") - Number(b.kind === "ai-draft"));
}
