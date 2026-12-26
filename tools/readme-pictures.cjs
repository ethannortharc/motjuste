// The pictures in README.md and README.zh.md, taken from the site itself: the opening of
// the home page as it goes from word to word, the page of one word, and a demo of each group.
//   npm run build && npm run serve                    in site/, and leave it running
//   node tools/readme-pictures.cjs [http://127.0.0.1:4331]
// Needs cwebp and webpmux (brew install webp), and a browser as site/scripts/pages.test.mjs does.
// Look at every picture afterwards: nothing here knows whether one is any good.
const { chromium } = require(require.resolve('playwright-core', { paths: [require('path').join(__dirname, '../site')] }));
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'docs/readme'), base = process.argv[2] ?? 'http://127.0.0.1:4331';
const LANGS = { en: ['/', 'README.md'], zh: ['/zh/', 'README.zh.md'] }, WORD = 'bento-grid';
const GROUPS = { styles: 'skeuomorphism', layouts: 'node-based-editor', components: 'stepper', motion: 'squash-and-stretch', art: 'ukiyo-e', type: 'kerning-kerning-pairs', code: 'bulkhead', methods: 'five-whys' };
const WIDE = 1120, HIGH = 680, FINE = 1.25, HOLD = 1700, WIPE = 1150, STEPS = 23; // WIPE is the length in site/src/scripts/hero.ts

const webp = (png, to, quality, box) => execFileSync('cwebp', ['-quiet', '-sharp_yuv', '-m', '6', '-q', String(quality), '-metadata', 'none', ...(box ? ['-crop', ...box.map(String)] : []), png, '-o', to]);

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'readme-')), browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  fs.mkdirSync(out, { recursive: true });
  const open = async (address, how) => {
    const p = await browser.newPage(how), wrong = [], url = new URL(address, base).href;
    p.on('response', (r) => { if (r.status() >= 400) wrong.push(`${r.status()} ${r.url()}`); }); p.on('requestfailed', (r) => wrong.push(`no answer: ${r.url()}`)); p.on('pageerror', (e) => wrong.push(e.message));
    const fine = () => { if (p.url() !== url) wrong.push(`${url} went on to ${p.url()}`); if (wrong.length) throw new Error(wrong.join(', ')); };
    await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); fine(); return [p, fine];
  };

  for (const [lang, [home, readme]] of Object.entries(LANGS)) {
    // The opening. The wipe is stopped and set forward step by step, so the pictures are the same every time.
    // A look at rest is stored whole; of a step only the strip that was wiped, and less finely: it is seen for an instant.
    const [p, fine] = await open(home, { viewport: { width: WIDE, height: HIGH }, deviceScaleFactor: FINE, bypassCSP: true }), film = [];
    await p.addStyleTag({ content: '*, ::before, ::after { transition: none !important }' });
    const looks = await p.$$eval('[data-world] button[data-look]', (l) => l.map((b) => [b.dataset.look, b.dataset.tone, b.textContent.trim()])); // not those of the look that is just being wiped off
    const names = fs.readFileSync(path.join(root, readme), 'utf8').match(/opening-\w+\.webp" alt="[^"]*[:：]\s*([^"]+?)[.。]"/)[1].split(/, | and |、|和/).join();
    if (looks.length !== 8 || looks.map((l) => l[2]).join() !== names) throw new Error(`the page has ${looks.map((l) => l[2])}, ${readme} says ${names}`);
    const press = (look) => p.evaluate((l) => document.querySelector(`[data-world] button[data-look="${l}"]`).click(), look), over = () => p.waitForSelector('.is-leaving', { state: 'detached' });
    const shot = async (ms, from, to) => {
      const png = path.join(tmp, `${lang}-${film.length}.png`), file = png.replace(/png$/, 'webp'), x = from === undefined ? 0 : 2 * Math.floor((from * FINE) / 2);
      await p.screenshot({ path: png }); webp(png, file, to === undefined ? 82 : 58, to === undefined ? null : [x, 0, Math.ceil(to * FINE) - x, HIGH * FINE]); film.push('-frame', file, `+${ms}+${x}+0+0-b`); return png;
    };
    await press(looks[1][0]); await over(); await press(looks[0][0]); await over(); await shot(HOLD);
    let half, near = Infinity;
    for (let i = 0; i < looks.length; i++) {
      const [, before] = looks[i], [look, after] = looks[(i + 1) % looks.length]; let last = 0, tone = before;
      await press(look);
      await p.waitForFunction(() => { const a = document.querySelector('.is-leaving')?.getAnimations().find((x) => x.effect.getKeyframes().some((k) => k.clipPath)); if (!(a?.currentTime > 0)) return false; a.pause(); window.wipe = a; return true; }, null, { polling: 'raf' });
      await p.waitForTimeout(320); // by now the page has put the colours of the new look on the bar
      for (let s = 1; s < STEPS; s++) {
        const at = (WIPE * s) / STEPS, now = at < 260 ? before : after;
        const [edge, off] = await p.evaluate(([t, tone]) => {
          window.wipe.currentTime = t; document.documentElement.dataset.over = tone;
          const edge = (parseFloat(getComputedStyle(document.querySelector('.is-leaving')).clipPath.split(' ').pop()) / 100) * innerWidth, r = document.querySelector('[data-player]').getBoundingClientRect();
          return [edge, Math.abs(edge - r.left - r.width / 2)];
        }, [at, now]);
        const png = await shot(WIPE / STEPS, ...(now === tone ? [last, edge] : [0, WIDE])); // the bar above has changed its colours all along
        last = edge; tone = now; if (!i && off < near) { near = off; half = png; }
      }
      await p.evaluate(() => window.wipe.finish()); await over();
      if (i < looks.length - 1) await shot(HOLD);
    }
    fine(); execFileSync('webpmux', [...film, '-loop', '0', '-o', path.join(out, `opening-${lang}.webp`)], { stdio: ['ignore', 'ignore', 'pipe'] });
    webp(half, path.join(out, `opening-${lang}-still.webp`), 82); await p.close(); // two looks on one player, for who asked for less motion

    // The page of a word, from its name to the end of what stands beside the demo.
    for (const [colorScheme, name] of [['light', `word-${lang}`], ['dark', `word-${lang}-dark`]]) {
      const [q, well] = await open(`${home}terms/${WORD}/`, { viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce', colorScheme }), png = path.join(tmp, `${name}.png`);
      await q.waitForSelector(`.stage iframe.is-in[src="/demo/${WORD}"]`); await q.waitForTimeout(1200);
      const [top, end] = await q.evaluate(() => { const at = (x) => document.querySelector(x).getBoundingClientRect(); return [at('.bar').bottom, Math.max(at('.stage__bar').bottom, at('.side > :last-child').bottom)]; });
      await q.screenshot({ path: png, fullPage: true, clip: { x: 0, y: top, width: 1280, height: Math.ceil(end - top + 36) } }); well(); webp(png, path.join(out, `${name}.webp`), 80); await q.close();
    }
  }

  for (const [group, slug] of Object.entries(GROUPS)) {
    const p = await browser.newPage({ javaScriptEnabled: false, offline: true, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.375 }), png = path.join(tmp, `${group}.png`);
    await p.setContent(fs.readFileSync(path.join(root, 'demos', `${slug}.html`), 'utf8')); await p.waitForTimeout(2500);
    await p.screenshot({ path: png }); webp(png, path.join(out, `${group}.webp`), 80); await p.close();
  }
  await browser.close(); fs.rmSync(tmp, { recursive: true });
  for (const f of fs.readdirSync(out).sort()) console.log(`${String(Math.round(fs.statSync(path.join(out, f)).size / 1024)).padStart(5)} KB  ${f}`);
})().catch((e) => { console.error(String(e.message ?? e).split('\n')[0]); process.exit(2); });
