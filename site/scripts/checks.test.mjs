// The checks themselves. Invented words, each with one fault planted in it, are looked at in one run:
// every fault is named, once, and what is right passes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { GROUPS } from "../src/lib/groups.ts";
import { authorOf, authorsOf } from "../src/lib/pieces.ts";
import { foreign } from "./language.mjs";

let made = 0;
const word = (slug) => `---
id: mj-${String(++made).padStart(8, "0")}
slug: ${slug}
name:
  zh: 第${made}个词
  en: ${slug}
type: visual-style
domains:
  - ${GROUPS[0].sections[0].domains[0]}
definition:
  zh: 一句话说清它是什么。
  en: One line that says what it is.
checklist:
  - id: p1
    zh: 看得见的第一个特征
    en: The first thing to see
  - id: p2
    zh: 看得见的第二个特征
    en: The second thing to see
  - id: p3
    zh: 看得见的第三个特征
    en: The third thing to see
confusables:
  - term: plain
    boundary:
      zh: 两个词差在哪里
      en: What tells the two apart
aliases:
  - text: 大家的叫法
    lang: zh
  - text: what people say
    lang: en
snippets:
  - text: Make it so.
    lang: en
  - text: 照这样做。
    lang: zh
upstream_key: elsewhere:one
provenance:
  '*': community
---

### When to use

- When it fits.

Keywords: one, two
`;
const swap = (from, to) => (s) => { assert.ok(s.includes(from), from); return s.replace(from, () => to); };
const text = (t) => swap("- When it fits.\n", `- When it fits.\n\n${t}\n`), point = (en) => swap("The third thing to see", JSON.stringify(en)), alias = (a) => swap("- text: what people say", `- text: ${JSON.stringify(a)}`);
const many = (n, w = "word") => Array(n).fill(w).join(" "), FROM = "*From [Elsewhere](https://elsewhere.example/words) (MIT)*";
const DEMO = `<!doctype html>\n<html lang="en"><head><title>a</title><style id="core">.a{}</style></head><body><!-- use:start --><p class="a">a</p><!-- use:end --></body></html>\n`;

/** What must pass. */
const right = {
  "a-label-that-ends-in-dots": point("The menu says “Save as…”"),
  "a-list-of-code": text("What to write:\n\n- `display: grid`\n- `gap: 8px`\n\nThe same in one piece:\n\n```css\n.a { gap: 8px }\n```"),
  "a-chinese-sign-in-code": text("A Chinese sentence ends in `。`, not in `.`"),
  "a-source-below-a-heading": text(`### Background\n\n${FROM}\n\nWhere it comes from.`),
  "a-title-in-letters": alias("TL;DR"), "a-method-in-python": alias("__init__"),
  "steps-of-a-page": text("Hero > Features > Call to action\n\n- Open File > Examples\n- Change > to >="),
  "a-count-in-brackets": text("Either a) one or b) two (x + 2), as he says (p. 1)."),
  "a-german-quotation": text("He writes: \"Das Format „Als Nutzer möchte ich …“ hilft.\""),
  "thirty-words": text(`She wrote: "${many(30)}".`),
  "a-quotation-of-its-own": text(`She wrote:\n\n> ${many(9)}\n> and the\n> ${many(9)}`),
  "a-prompt-of-ones-own": text("Ask for it like this:\n\n```\n" + many(60) + "\n```"),
  "steps-below-a-step": text("- First:\n  - one\n  - two"),
  "a-line-that-goes-on": text("Two sizes are common:\nsmall and large."),
  "a-list-with-brackets": text("Choose one of these:\n\n1) Cancel\n2) OK"),
  "a-quotation-in-a-list": text("- > One short quotation.\n- > Another one, by somebody else."),
  "the-same-words-around-other-code": text(`${many(20)}: \`display: flex\`\n\n${many(20)}: \`display: grid\``),
  "a-screen-in-inches": text("Use a 12\" screen for this test."), "half-a-range": text("If x is in [0, 1), its integer part is zero."),
  "chinese-in-code": text("Write `const label = \"示例\"`, or the whole of it:\n\n~~~js\nconst label = \"示例\";\n\n- 1\n~~~"),
  "lines-that-end-in-another-way": (s) => s.replace(/\n/g, "\r\n"),
  "a-name-and-its-sharp-one": swap("  - text: what people say\n    lang: en", "  - text: C\n    lang: en\n  - text: C#\n    lang: en"),
  "two-of-one-chinese-name": (s) => s.replace(/zh: 第\d+个词/, "zh: 访问控制（abc）"), "two-of-one-chinese-name-b": (s) => s.replace(/zh: 第\d+个词/, "zh: 访问控制（def）"),
  "a-name-in-other-letters": swap("  - text: what people say\n    lang: en", "  - text: 侘寂の\n    lang: ja")
};
/** What must not: the fault, and what is said about it. */
const wrong = {
  "no-head": [() => "### Only a text\n\nwords\n", /no YAML head/],
  "a-head-that-does-not-parse": [swap("name:\n", "name: [\n"), /does not parse/],
  "a-head-with-nothing-in-it": [() => "---\n# nothing\n---\n\nwords\n", /holds no fields/],
  "another-file-name": [swap("slug: another-file-name", "slug: something-else"), /the file name says another-file-name/],
  "the-id-of-another": [(s) => s.replace(/id: mj-\d+/, "id: mj-00000001"), /id mj-00000001 is also in/],
  "the-name-of-another": [swap("  en: the-name-of-another", "  en: Plain"), /the name Plain is also in/],
  "the-chinese-name-of-another": [(s) => s.replace(/zh: 第\d+个词/, "zh: 第1个词"), /the Chinese name 第1个词 is also in/],
  "a-number-for-a-name": [(s) => s.replace(/zh: 第\d+个词/, "zh: 404"), /name\.zh is not a text: put 404 in quotes/],
  "no-list": [(s) => s.replace(/aliases:\n[\s\S]*?snippets:/, "aliases:\n  text: one\nsnippets:"), /aliases is a list/],
  "no-such-place": [(s) => s.replace(/domains:\n {2}- \S+/, "domains:\n  - design/nowhere"), /no such domain: design\/nowhere/],
  "half-a-point": [point("One thing and then…"), /key point p3 stops in the middle/],
  "a-point-in-one-language": [swap("    zh: 看得见的第三个特征\n", ""), /key point p3 needs both languages/],
  "a-point-with-nothing-in-it": [swap("checklist:\n", "checklist:\n  -\n"), /checklist: entry 1 holds no fields/],
  "two-points-of-one-name": [(s) => swap("    en: The third thing to see\n", "")(s).replace("id: p3", "id: p2"), /two key points are called p2/, /key point p2 needs both languages/],
  "a-long-quotation-in-a-point": [point(`He said: "${many(31)}".`), /key point p3: a quotation of 31 words/],
  "a-source-in-a-definition": [swap("definition:\n", "definition:\n  src: community\n"), /definition\.src is read by nothing/],
  "a-pair-twice": [swap("confusables:\n", "confusables:\n  - term: plain\n    boundary: { zh: 甲, en: a }\n"), /two entries for plain/],
  "a-pair-without-a-word": [(s) => s.replace(/boundary:\n.*\n.*/, "boundary: {}"), /confusable plain needs a line in both languages/],
  "a-pair-with-nobody": [swap("- term: plain", "- term: not-there"), /points to not-there, which is not in terms/],
  "an-unknown-source": [swap("- text: 照这样做。", "- text: 照这样做。\n    src: nobody"), /source nobody is not in sources\.yaml/],
  "an-unknown-import": [swap("upstream_key: elsewhere", "upstream_key: elswhere"), /source elswhere is not in/],
  "no-source": [swap("'*': community", "definition.zh: community"), /provenance needs at least "\*"/],
  "a-source-of-nothing": [swap("'*': community", "'*': community\n  definiton.zh: community"), /provenance\.definiton\.zh: no such field/],
  "a-source-of-no-section": [swap("'*': community", "'*': community\n  text.more: elsewhere"), /source of a section "More key points", which is not there/],
  "a-source-under-another-name": [text(`More.\n\n${FROM.replace("Elsewhere]", "Somewhere]")}\n\nWords.`), /the line of this source reads \*From \[Elsewhere\]/],
  "a-source-with-another-licence": [text(`More.\n\n${FROM.replace("MIT", "Apache-2.0")}\n\nWords.`), /the line of this source reads .* \(MIT\)\*/],
  "a-source-that-is-not-registered": [text(`More.\n\n${FROM.replace("/words", "/others")}\n\nWords.`), /names a source that is not in sources\.yaml/],
  "chinese-in-english": [swap("  en: One line", "  en: 一 One line"), /Chinese in English: definition\.en: "一 One line th"/],
  "a-chinese-sign-in-english": [text("- **Title**：words"), /a Chinese sign in English \(：\)/],
  "english-in-chinese": [swap("  zh: 一句话说清它是什么。", "  zh: What it is"), /English in Chinese: definition\.zh/],
  "marks-in-an-alias": [alias("_What_ people say"), /alias .* only what people say/],
  "a-remark-in-an-alias": [alias("OKRs; after iMBO"), /alias .* only what people say/],
  "half-an-alias": [alias("FMECA (Failure Mode"), /alias .* only what people say/],
  "an-alias-twice": [swap("  - text: what people say\n    lang: en", "  - text: B-tree\n    lang: en\n  - text: B tree\n    lang: en"), /alias "B tree" stands there twice: "B-tree" differs in signs or capitals only/],
  "html-in-a-text": [text("Some <b>bold</b> words"), /HTML in the text \(<b>\)/],
  "what-is-left-of-an-element": [text('title="One" href="https://a.example/" />'), /leftovers of a page element/],
  "a-link-that-runs": [text("[here](javascript:1)"), /a link that is not a web address/],
  "an-empty-item": [text("- \n- two"), /a list item with nothing in it/],
  "an-empty-heading": [text("### Another\n\n### And another\n\nWords."), /a heading with nothing under it: ### Another$/],
  "an-empty-heading-at-the-end": [text("### Nothing"), /a heading with nothing under it: ### Nothing$/],
  "a-heading-with-a-source-only": [text(`### Another\n\n${FROM}\n\n### And another\n\nWords.`), /a heading with nothing under it: ### Another$/],
  "a-colon-and-nothing": [text("There are two of them:\n\n### Another\n\nWords."), /ends in a colon, and no list, quotation or code follows: "There are two of them:"/],
  "a-word-that-was-a-link-in-front": [text("- > and others"), /a > where a word is missing/],
  "a-word-that-was-a-link": [text("- Closely related to > and others"), /a > where a word is missing/],
  "a-line-that-was-a-link": [text("It is closely related to\n> and others"), /begins with > right after/],
  "lines-that-run-together": [text("Trigger: a click\nDuration: 200 ms"), /lines that a page shows as one/],
  "a-space-before-a-comma": [text("One , two."), /a space before , in "One ,"/],
  "a-paragraph-twice": [text(`${many(20)}.\n\nOther words.\n\n${many(20)}.`), /the same paragraph twice/],
  "half-a-bracket": [text("Compressed by software (or by hand. More."), /\( is opened and not closed/],
  "half-a-quotation": [text("He calls it “a tree."), /“ is opened and not closed/],
  "half-a-quotation-in-a-point": [point('Not a "project.'), /key point p3: " is opened and not closed/],
  "a-word-gone-from-a-quotation": [text('He says "these are not" and "are not either ".'), /begins or ends with a space/],
  "a-long-quotation": [text(`He said: "${many(31)}".`), /a quotation of 31 words/],
  "a-long-quotation-over-two-lines": [text(`He said: “${many(20)}\n${many(20)}”.`), /a quotation of 40 words/],
  "a-long-quotation-of-its-own": [text(`He said:\n\n> ${many(20)}\n> ${many(20)}`), /a quotation of 40 words/],
  "many-quotations": [text(`He said "${many(20)}" and "${many(25)}".`), /2 quotations of together 45 words/]
};
const demos = {
  "a-script": [DEMO.replace("<p ", "<script>1</script><p "), /script, embedded page, media or outside file/],
  "an-address-outside": [DEMO.replace(".a{}", ".a{background:url(//a.example/a.png)}"), /an outside address/],
  "nothing-to-copy": [DEMO.replace("<!-- use:start -->", ""), /no markup to copy/],
  "a-nameless-author": [DEMO.replace("<head>", '<head><meta name="author">'), /the author is told as/],
  "an-author-in-letters-of-html": [DEMO.replace("<head>", '<head><meta name="author" content="Fran&ccedil;ois">'), /write the letters themselves, not &ccedil;/],
  "two-authors": [DEMO.replace("<head>", '<head><meta name="author" content="Ann"><meta name="author" content="Lee">'), /2 authors in lines of their own/],
  "an-author-that-goes-on": [DEMO.replace("<head>", `<head><meta content='${many(20)}' name=author />`), /in 1 to 60 characters/],
  "an-author": [DEMO.replace("<head>", '<head><meta content="李明" name="author" />')]
};

test("the check of the content names each fault and lets the rest pass", () => {
  const root = mkdtempSync(join(tmpdir(), "motjuste-checks-")), put = (path, s) => writeFileSync(join(root, path), s);
  try {
    for (const d of ["terms/zh", "demos", "examples"]) mkdirSync(join(root, d), { recursive: true });
    put("sources.yaml", '- { id: community, name: 贡献者, kind: community, license: CC-BY-SA-4.0 }\n- { id: elsewhere, name: Elsewhere, kind: import, url: "https://elsewhere.example/words", license: MIT }\n');
    put("terms/plain.md", word("plain").replace("term: plain", "term: a-script")); // the others point to it; the three that take its id or name come after it in the alphabet, where the fault is told
    for (const [slug, change] of Object.entries(right)) put(`terms/${slug}.md`, change(word(slug)));
    for (const [slug, [change]] of Object.entries(wrong)) put(`terms/${slug}.md`, change(word(slug)));
    for (const [slug, [html]] of Object.entries(demos)) { put(`terms/${slug}.md`, word(slug)); put(`demos/${slug}.html`, html); }
    put("terms/zh/plain.md", "### 更多要点\n\n- 一条要点\n"); put("terms/zh/a-list-of-code.md", "### 空的\n\n### 更多要点\n\n- 一条要点\n"); put("terms/zh/nobody.md", "文字。\n"); put("terms/zh/a-list-with-brackets.md", `### 更多\n\n${FROM}\n\n另一处的一段话。\n`); put("terms/zh/a-line-that-goes-on.md", `### 更多\n\n${FROM.replace("MIT", "BSD")}\n\n另一处的一段话。\n`);
    put("terms/zh/a-german-quotation.md", `这一段说：“${"很长的原话".repeat(13)}”。\n\nA paragraph in English.\n`);
    put("examples/plain.js", "one\n".repeat(20)); put("examples/plain.py", "one\n".repeat(20)); put("examples/a-list-of-code.js", "one\n");
    const { status, stdout, stderr } = spawnSync(process.execPath, [fileURLToPath(new URL("check-content.mjs", import.meta.url)), root], { encoding: "utf8" });
    assert.equal(status, 1, stdout + stderr);
    const said = new Map(); for (const l of stderr.trimEnd().split("\n").slice(0, -1)) { const [, file, what] = l.match(/^(\S+?): (.*)$/) ?? [, "?", l]; said.set(file, [...(said.get(file) ?? []), what]); }
    const expect = (file, ...ways) => { const got = said.get(file) ?? []; said.delete(file); assert.equal(got.length, ways.length, `${file}: ${got.join(" | ") || "nothing said"}`); ways.forEach((w, i) => assert.match(got[i], w, file)); };
    for (const [slug, [, ...ways]] of Object.entries(wrong)) expect(`terms/${slug}.md`, ...ways);
    for (const [slug, [, way]] of Object.entries(demos)) if (way) expect(`demos/${slug}.html`, way);
    expect("terms/zh/a-list-of-code.md", /nothing under it: ### 空的/); expect("terms/zh/nobody.md", /belongs to no term/); expect("terms/zh/a-line-that-goes-on.md", /the line of this source reads/); expect("terms/zh/a-german-quotation.md", /a paragraph in English/, /a quotation of 33 words/);
    expect("examples/plain.py", /a second example/); expect("examples/a-list-of-code.js", /1 lines of code/);
    assert.deepEqual([...said], [], "nothing else is said");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("who made a demo is read however it is written, and never made up", () => {
  const of = (meta) => authorOf(`<!doctype html><head>${meta}<title>a</title></head>`);
  for (const meta of ['<meta name="author" content="Ann B. Lee">', "<meta content='Ann B. Lee' name='author' />", '<META  Content="Ann B.\n Lee" NAME=author>']) assert.equal(of(meta), "Ann B. Lee", meta);
  assert.equal(of('<meta name="author" content="Ann &amp; Lee &#x674E;&#26126;">'), "Ann & Lee 李明");
  assert.equal(of('<meta name="author" content="a > b">'), "a > b");
  assert.equal(of('<meta name="author">'), "");
  assert.equal(of('<meta name="description" content="author">'), undefined);
  assert.equal(of('<meta name="authority" content="x">'), undefined);
  assert.equal(of('<!-- <meta name="author" content="Your name"> -->'), undefined);
  assert.equal(authorOf('<!doctype html><head><title>a</title></head><body><meta name="author" content="Ann"></body>'), undefined);
  assert.deepEqual(authorsOf('<head><meta name="author" content="Ann"><meta name="author" content="Lee"></head>'), ["Ann", "Lee"]);
});

test("a page speaks one language, and a name stays as it is written", () => {
  assert.deepEqual(foreign('<p>The demo was written by <span class="by" translate="no">李明</span>.</p>', false), []);
  assert.equal(foreign("<p>The demo was written by 李明.</p>", false).length, 1);
  assert.equal(foreign("<p>The demo was written by &#x674E;&#26126;.</p>", false).length, 1);
  assert.deepEqual(foreign('<nav class="lang"><a>中文</a></nav><pre>// 注释</pre><p>Write <code>label = "示例"</code>.</p>', false), []);
  assert.deepEqual(foreign('<h1>液态玻璃</h1><p lang="en">Liquid glass that bends the light</p><pre>one two three four five</pre><p>看 Liquid Glass 的边缘</p>', true), []);
  assert.equal(foreign("<p>One two three four five</p>", true).length, 1);
  assert.deepEqual(foreign('<p>Use the default option <strong>就行</strong></p><li><a href="https://a.example/">One two three four five</a>，2008</li>', true), []);
  assert.equal(foreign("<p><em>One</em> two three four five</p>", true).length, 1);
  assert.equal(foreign('<li><a href="https://a.example/">Title</a>, one two three four five</li>', true).length, 1);
  assert.equal(foreign('<button aria-label="Copy this">复制</button>', true).length, 1);
  assert.equal(foreign('<meta name="description" content="What it is">', true).length, 1);
});
