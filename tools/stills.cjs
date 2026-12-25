// Small pictures of the few demos that Safari takes long to paint (big textures under
// SVG filters: half a second and more, during which the page stands still). Lists show
// them in Safari in place of the running demo; the page of the word always runs it.
//   node tools/stills.cjs            draws anew those whose demo has changed
//   node tools/stills.cjs <slug> …   adds these
// The name holds the start of the demo's SHA-256, so a picture of an older demo is noticed.
const { chromium } = require(require.resolve('playwright-core', { paths: [require('path').join(__dirname, '../site')] }));
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const root = path.join(__dirname, '..'), dir = path.join(root, 'site/public/still');

(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const have = new Map(fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).map((f) => [f.slice(0, -13), f]));
  const asked = process.argv.slice(2), browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  let drawn = 0;
  for (const slug of asked.length ? asked : have.keys()) {
    const file = path.join(root, 'demos', slug + '.html'), old = have.get(slug);
    if (!fs.existsSync(file)) { if (old) fs.rmSync(path.join(dir, old)); console.log(`${slug}: no such demo`); continue; }
    const html = fs.readFileSync(file, 'utf8'), name = `${slug}-${createHash('sha256').update(html).digest('hex').slice(0, 8)}.jpg`;
    if (old === name) continue;
    const page = await browser.newPage({ javaScriptEnabled: false, offline: true, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.6 });
    await page.setContent(html); await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(dir, name), type: 'jpeg', quality: 70 });
    await page.close(); if (old) fs.rmSync(path.join(dir, old)); drawn++;
  }
  await browser.close(); console.log(`${drawn} drawn`);
})().catch((e) => { console.error(String(e.message ?? e).split('\n')[0]); process.exit(2); });
