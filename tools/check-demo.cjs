// Looks at demos in a real browser. Scripts off, network shut: they were written
// by a model or by a stranger.
//   node tools/check-demo.cjs demos/<slug>.html ...            faults on the screen, exit 1 when there are any
//   node tools/check-demo.cjs --shot <dir> demos/<slug>.html   also saves <slug>.png, -phone.png and -use.png
//   node tools/check-demo.cjs --json demos/<slug>.html         one line of JSON per file
// Browser: CHROME=<path>, or the one from `npx playwright-core install chromium-headless-shell` in site/.
const fs = require('fs'), path = require('path');
const { chromium } = require(require.resolve('playwright-core', { paths: [path.join(__dirname, '../site')] }));

/** Art and graphics are fixed 1280x800 boards; everything else adapts to a phone. */
function kindOf(slug) {
  const term = path.join(__dirname, '../terms', slug + '.md');
  const head = fs.existsSync(term) ? fs.readFileSync(term, 'utf8').split('\n---\n')[0] : '';
  return { fluid: !/^\s*- design\/(art|graphic)$/m.test(head), picture: /^type: (code-pattern|methodology|protocol|writing)$/m.test(head) };
}

/** Rules that reach the original of a <use> but not its copies: a copy does not see the ancestors of the original. */
const lost = () => {
  const out = [], rules = [], fills = [], drawn = new Set(), paints = /^(fill|stroke|font|opacity|text-anchor|letter-spacing|transform|display|visibility|filter|mask|clip-path|color|vector-effect)/;
  const walk = (list) => { for (const r of list) { if (r.media && !matchMedia(r.media.mediaText).matches) continue; if (r.selectorText && [...r.style].some((p) => paints.test(p))) rules.push(r.selectorText); if (r.selectorText && r.style.fill) fills.push(r.selectorText); if (r.cssRules?.length && r.type !== 7) walk(r.cssRules); } };
  for (const s of document.styleSheets) walk(s.cssRules);
  for (const u of document.querySelectorAll('use')) {
    const id = (u.getAttribute('href') || u.getAttribute('xlink:href') || '').slice(1), t = id && document.getElementById(id);
    if (!t) { out.push(`<use> of #${id}, which is not there`); continue; }
    // what the original has from the group around it, its copy lacks: without a colour of its own it is drawn black
    const here = u.cloneNode(false), own = t.cloneNode(true), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    for (const { name, value } of here.attributes) if (!/href|^id$/.test(name)) g.setAttribute(name, value);
    const before = [t, ...t.querySelectorAll('*')].map((e) => getComputedStyle(e).fill); g.append(own); u.after(g);
    if (!t.closest('defs,symbol') && [own, ...own.querySelectorAll('*')].some((e, i) => /^(path|rect|circle|ellipse|polygon|text)$/.test(e.tagName) && getComputedStyle(e).fill === 'rgb(0, 0, 0)' && before[i] !== 'rgb(0, 0, 0)')) out.push(`the copy drawn by <use href="#${id}"> is black: give the <use> the fill its original has from the group around it`);
    // and a rule written for the place where the copy stands ('.sign rect') never gets into it
    const inner = [t, ...t.querySelectorAll('*')], within = (e, sel) => { try { return e.matches(sel); } catch { return false; } };
    const black = (e) => getComputedStyle(e).fill === 'rgb(0, 0, 0)', reached = (e) => fills.filter((sel) => within(e, sel));
    if (black(u) && [own, ...own.querySelectorAll('*')].some((e, i) => black(inner[i]) && !black(e) && reached(e).length && !reached(inner[i]).length)) out.push(`a fill given by a rule around <use href="#${id}"> never reaches its copy, which is drawn black: put the fill on the <use>`);
    g.remove();
    if (drawn.has(id)) continue; drawn.add(id);
    const copy = t.cloneNode(true); document.createDocumentFragment().append(copy);
    const a = [t, ...t.querySelectorAll('*')], b = [copy, ...copy.querySelectorAll('*')];
    for (const sel of rules) {
      try { if (a.some((e, i) => e.matches(sel) && !b[i].matches(sel))) out.push(`"${sel.slice(0, 80)}" does not reach the copies drawn by <use href="#${id}">: name the element itself, without its ancestors`); } catch { /* a selector for something else */ }
    }
  }
  return [...new Set(out)];
};

// measured in the page
const measure = ({ width, height, board }) => {
  const out = [], de = document.documentElement, vis = e => { for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.05) return false; } return true; };
  if (de.scrollWidth > width + 1) {
    const w = [...document.body.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > width + 1).slice(0, 3).map(e => e.tagName.toLowerCase() + '.' + (e.getAttribute('class') || ''));
    out.push(`sideways scrolling at ${width} px wide (${de.scrollWidth} px): ${w.join(', ')}`);
  }
  if (width > 1000 && de.scrollHeight > height + 1) out.push(`the page is ${de.scrollHeight} px high at 1280x800; it must fit in 800`);
  if (board && de.scrollHeight < height - 1 && document.body.getBoundingClientRect().height < height - 1) out.push(`the board is ${Math.round(document.body.getBoundingClientRect().height)} px high instead of 800`);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), boxes = [];
  for (let n; (n = walk.nextNode());) {
    const say = n.data.trim(), el = n.parentElement; if (!say || !el || /^(STYLE|TITLE|DESC)$/i.test(el.tagName) || el.closest('defs,symbol,pattern,mask,clipPath') || !vis(el)) continue;
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.width < 1 || b.height < 1) continue;
    const svg = el.closest('svg'), size = parseFloat(getComputedStyle(el).fontSize) * (svg && el.getScreenCTM ? Math.hypot(el.getScreenCTM().a, el.getScreenCTM().b) : 1);
    if (size < 11.4 && /[\p{L}\p{N}]{2}/u.test(say)) out.push(`text of ${size.toFixed(1)} px at ${width} px wide: “${say.slice(0, 24)}”`);
    if (!svg) for (let x = el; x && x !== document.body; x = x.parentElement) {
      const s = getComputedStyle(x), c = x.getBoundingClientRect();
      if (/hidden|clip/.test(s.overflowX) && s.textOverflow !== 'ellipsis' && (b.right > c.right + 2 || b.left < c.left - 2) && b.right > c.left && b.left < c.right && s.animationName === 'none' && el.getAnimations().length === 0) { if (!x.getAnimations({ subtree: true }).length) out.push(`text cut off at ${width} px wide: “${say.slice(0, 24)}”`); break; }
      if (/auto|scroll/.test(s.overflowX + s.overflowY)) break;
    }
    boxes.push({ say, b, el, svg });
    const moving = x => { for (; x; x = x.parentElement) if (x.getAnimations().length) return true; return false; }, boxed = x => { for (; x && x !== document.body; x = x.parentElement) if (getComputedStyle(x).overflowX !== 'visible') return true; return false; };
    if ((b.left < -2 || b.right > width + 2) && b.bottom > 0 && (!svg || !board) && !moving(el) && !boxed(el)) out.push(`text runs over the edge of the window at ${width} px wide: “${say.slice(0, 24)}”`);
  }
  // two different texts on top of each other, with nothing opaque between them
  const solid = e => { const s = getComputedStyle(e), a = (s.backgroundColor.match(/[\d.]+/g) || []).map(Number); return s.backgroundImage !== 'none' || s.backdropFilter !== 'none' && !!s.backdropFilter || (a.length === 3 || a[3] > 0.6) || /^(img|svg|rect|path|circle|ellipse|polygon|use|image)$/i.test(e.tagName) && s.fill !== 'none'; };
  let laid = 0;
  for (let i = 0; i < boxes.length && laid < 3; i++) for (let j = i + 1; j < boxes.length && laid < 3; j++) {
    const A = boxes[i], B = boxes[j]; if (A.say === B.say || A.say.length < 2 || B.say.length < 2 || A.el === B.el || A.el.contains(B.el) || B.el.contains(A.el)) continue;
    const l = Math.max(A.b.left, B.b.left), r = Math.min(A.b.right, B.b.right), t = Math.max(A.b.top, B.b.top), d = Math.min(A.b.bottom, B.b.bottom);
    if (r - l < 4 || d - t < 4 || (r - l) * (d - t) < 0.12 * Math.min(A.b.width * A.b.height, B.b.width * B.b.height)) continue;
    const at = document.elementsFromPoint((l + r) / 2, (t + d) / 2), a = at.indexOf(A.el), c = at.indexOf(B.el); if (a < 0 || c < 0) continue;
    if (at.slice(Math.min(a, c), Math.max(a, c)).some(solid)) continue;
    out.push(`text on top of text at ${width} px wide: “${A.say.slice(0, 20)}” and “${B.say.slice(0, 20)}”`); laid++;
  }
  return { out: [...new Set(out)].slice(0, 6), text: boxes.length };
};

async function check(browser, file, { fluid, picture, shot }) {
  const slug = path.basename(file, '.html'), html = fs.readFileSync(file, 'utf8'), faults = [];
  const need = (ok, say) => { if (!ok) faults.push(say); };

  // what the file may hold
  const bare = html.replace(/xmlns(:\w+)?=(["']|%22|\\")http:\/\/www\.w3\.org\/[^"'%\\]*/g, '');
  need(!/<script|<iframe|<object|<embed|<link\b|<base\b|<video|<audio|http-equiv/i.test(html), 'forbidden element (script, iframe, object, embed, link, base, media or http-equiv)');
  need(!/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<style[\s\S]*?<\/style>/g, '')), 'an event attribute (on…=)');
  need(!/https?:\/\/|javascript:|@import|@font-face/i.test(bare), 'an outside address, @import or @font-face');
  need(!/data:(?!image\/svg\+xml)[a-z]+\//i.test(html), 'a data: address other than image/svg+xml');
  const core = (html.match(/<style id="core">([\s\S]*?)<\/style>/) || [])[1] || '';
  if (!picture) need(core.trim(), 'no <style id="core">'); need(/<style id="scene">/.test(html), 'no <style id="scene">');
  const marks = [html.split('<!-- use:start -->').length - 1, html.split('<!-- use:end -->').length - 1];
  need(picture || marks[0] === 1 && marks[1] === 1, `the markers use:start / use:end must each occur once (found ${marks})`);
  const use = (html.match(/<!-- use:start -->([\s\S]*?)<!-- use:end -->/) || [])[1] || '';
  need(picture || core.includes('.' + slug) || /^\d/.test(slug), `core has no class that starts with .${slug}`);
  need(html.length < 40000, `the document is ${Math.round(html.length / 1024)} KB: too long`);
  need(picture || use.length < 9000, 'the fragment to copy is too long; keep the smallest markup that shows it');

  const ctx = await browser.newContext({ javaScriptEnabled: false, offline: true, viewport: { width: 1280, height: 800 } });
  const see = async (doc, size, name, look) => {
    const p = await ctx.newPage(); await p.setViewportSize(size); await p.setContent(doc, { waitUntil: 'load', timeout: 20000 }); await p.waitForTimeout(700);
    if (look) faults.push(...(await p.evaluate(measure, { ...size, board: !fluid })).out, ...(name ? [] : await p.evaluate(lost)));
    const png = await p.screenshot(shot ? { path: path.join(shot, slug + name + '.png'), timeout: 60000 } : { timeout: 60000 }); await p.close(); return png;
  };
  const png = await see(html, { width: 1280, height: 800 }, '', true);
  need(png.length > 5000, 'the piece is nearly blank');
  if (fluid) await see(html, { width: 390, height: 800 }, '-phone', true);
  if (core && use) {
    const alone = await see(`<!doctype html><meta charset="utf-8"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui}</style><style>${core}</style>${use}`, { width: 800, height: 500 }, '-use', false);
    need(alone.length > 3200, 'the core style and the marked fragment show nothing on their own');
  }
  await ctx.close();
  return faults;
}

async function main() {
  const args = process.argv.slice(2), json = args.includes('--json'), at = args.indexOf('--shot'), shot = at >= 0 ? args[at + 1] : '';
  const files = args.filter((a, i) => a.endsWith('.html') && (at < 0 || i !== at + 1));
  if (!files.length) { console.error('which demo? node tools/check-demo.cjs demos/<slug>.html'); process.exit(2); }
  if (shot) fs.mkdirSync(shot, { recursive: true });
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  let bad = 0, next = 0;
  await Promise.all(Array.from({ length: Math.min(6, files.length) }, async () => {
    while (next < files.length) {
      const file = files[next++], slug = path.basename(file, '.html'), faults = await check(browser, file, { ...kindOf(slug), shot });
      if (faults.length) bad++;
      if (json) console.log(JSON.stringify({ slug, faults })); else console.log(faults.length ? `${file}\n  - ${faults.join('\n  - ')}` : `${file} ok`);
    }
  }));
  await browser.close();
  if (!json) console.log(`${files.length} demos, ${bad} with faults`);
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(String(e.message ?? e).split('\n')[0]); process.exit(2); });
