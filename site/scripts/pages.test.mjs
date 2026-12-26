// The pages as a visitor uses them, in a real browser.
//   needs dist/ from npm run build and a browser: CHROME=<path>, or npx playwright-core install chromium-headless-shell
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { start } from "./lib/server.mjs";

let base, stop, got, browser;
before(async () => { ({ base, stop, got } = await start()); browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {}); });
after(async () => { await browser?.close(); stop?.(); });
async function open(path, { width = 1440, height = 900, ...more } = {}) {
  const c = await browser.newContext({ viewport: { width, height }, permissions: ["clipboard-read", "clipboard-write"], ...more }), p = await c.newPage(), errors = [];
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); }); p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base + path); await p.waitForLoadState("networkidle"); await p.evaluate(() => document.fonts.ready);
  return { p, errors, close: () => c.close() };
}
const text = (p, sel) => p.locator(sel).first().textContent();
const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test("no page is wider than its window, and the page policy stops nothing", async () => {
  for (const width of [390, 1440, 2560]) for (const path of ["/", "/zh/", "/zh/layouts/", "/code/", "/zh/terms/bento-grid/", "/terms/saga-pattern/", "/zh/about/", "/404"]) {
    const { p, errors, close } = await open(path, { width });
    assert.equal(await wide(p), 0, `${path} at ${width}`); assert.deepEqual(errors.filter((e) => !(path === "/404" && e.includes("404"))), [], `${path} at ${width}`); await close();
  }
});
test("the bar above keeps all it holds inside the window, whatever its width, also beside a scrollbar", async () => {
  for (const path of ["/", "/zh/", "/methods/"]) {
    const { p, close } = await open(path, { reducedMotion: "reduce" });
    for (const width of [320, 390, 600, 601, 900, 1024, 1100, 1101, 1110, 1120, 1133, 1150, 1180, 1181, 1200, 1280]) for (const taken of width > 1000 ? [0, 17] : [0]) {
      await p.setViewportSize({ width, height: 800 });
      const faults = await p.evaluate((taken) => {
        document.documentElement.style.paddingRight = `${taken}px`; // what a scrollbar takes on Windows; @media does not know of it
        const parts = [".bar__home", ".bar__nav", ".bar__find", ".bar__more"].map((x) => [x, document.querySelector(x), document.querySelector(x).getBoundingClientRect()]);
        return parts.flatMap(([x, el, r], i) => [
          !r.width || !r.height || r.left < -0.5 || r.right > innerWidth - taken + 0.5 ? `${x} stands from ${r.left} to ${r.right}` : [],
          r.height > 50 ? `${x} runs over two lines` : [],
          el.scrollWidth > el.clientWidth && !(x === ".bar__nav" && innerWidth <= 1100) ? `${x} is cut off` : [],
          parts.slice(i + 1).filter(([, , q]) => r.left < q.right && q.left < r.right && r.top < q.bottom && q.top < r.bottom).map(([y]) => `${x} lies over ${y}`)].flat());
      }, taken);
      assert.deepEqual(faults, [], `${path} at ${width}, ${taken} of it taken`);
    }
    await close();
  }
});
test("the opening: a chosen word puts its look on, and the turning stops until asked for", async () => {
  const { p, errors, close } = await open("/"), look = () => p.getAttribute("[data-world]", "data-look"), going = () => p.evaluate(() => document.querySelector("[data-hero]").classList.contains("is-going"));
  assert.equal(await going(), true); assert.equal(await p.getAttribute("html", "data-over"), "dark");
  const b = p.locator("[data-world] button[data-look=neubrutalism]"); await b.click(); assert.equal(await p.locator(".is-leaving").count(), 1);
  assert.equal(await look(), "neubrutalism"); assert.equal(await going(), false); assert.equal(await b.getAttribute("aria-pressed"), "true");
  assert.equal(await text(p, "[data-world] [data-word]"), await b.textContent()); assert.equal(await p.getAttribute("[data-world] [data-word]", "href"), "/terms/neubrutalism/");
  await p.waitForSelector(".is-leaving", { state: "detached" }); await p.waitForFunction(() => document.documentElement.dataset.over === "light");
  await p.click("[data-stop]"); assert.equal(await going(), true);
  // the line over the word is the clock: at its end the next word is on
  await p.evaluate(() => document.getAnimations().find((a) => a.animationName === "rail-go").finish()); await p.waitForFunction(() => document.querySelector("[data-world]").dataset.look === "neumorphism"); assert.equal(await going(), true);
  const clock = () => p.evaluate(() => { const a = document.getAnimations().find((x) => x.animationName === "rail-go"); return [a.playState, a.effect.getTiming().duration]; });
  await p.waitForSelector(".is-leaving", { state: "detached" }); await p.mouse.move(5, 300); assert.deepEqual(await clock(), ["running", 7000]);
  await p.hover("[data-world] [data-play]"); assert.deepEqual(await clock(), ["paused", 7000]);
  await p.evaluate(() => scrollTo({ top: 1400, behavior: "instant" })); await p.waitForFunction(() => !document.documentElement.dataset.over); assert.equal(await p.isVisible(".bar__find"), true);
  assert.deepEqual(errors, []); await close();
  const calm = await open("/", { reducedMotion: "reduce" }); assert.equal(await calm.p.evaluate(() => document.querySelector("[data-hero]").classList.contains("is-going")), false);
  assert.equal(await calm.p.isVisible("[data-stop]"), false); await calm.p.click("button[data-look=art-deco]"); assert.equal(await calm.p.locator(".is-leaving").count(), 0); await calm.close();
});
test("the player: plays to the end, and starts again only when told to repeat", async () => {
  const { p, close } = await open("/", { reducedMotion: "reduce" }), end = () => p.evaluate(() => { const r = document.querySelector("[data-at]"); r.value = r.max; r.dispatchEvent(new Event("input")); }), on = () => p.getAttribute("[data-play]", "aria-pressed");
  await p.click("[data-play]"); await end(); await p.waitForFunction(() => +document.querySelector("[data-at]").value < 5); assert.equal(await on(), "true");
  await p.uncheck("[data-again]"); await end(); await p.waitForSelector("[data-play][aria-pressed=false]"); assert.equal(await text(p, "[data-now]"), "3:48"); await close();
});
test("on a phone the wipe runs to its end, though the height changes with the look", async () => {
  const { p, close } = await open("/zh/", { width: 390, height: 844 }); await p.locator("[data-world] button[data-look=neubrutalism]").click();
  await p.waitForFunction(() => { const old = document.querySelector(".is-leaving"), a = old?.getAnimations().find((x) => x.effect.target === old); return a && a.currentTime > 500; }, null, { polling: 50, timeout: 5000 }); await close();
});
test("pointing at a word on the home page shows it", async () => {
  const { p, close } = await open("/zh/"); await p.locator("[data-show=claymorphism]").scrollIntoViewIfNeeded(); await p.hover("[data-show=claymorphism]");
  await p.waitForSelector("[data-stage-link] iframe[src*=claymorphism]"); assert.equal(await text(p, "[data-stage-name]"), await text(p, "[data-show=claymorphism]"));
  assert.match(await p.getAttribute("[data-stage-link]", "href"), /\/zh\/terms\/claymorphism\/$/); await close();
});
test("the language switch keeps the page, and a missing page speaks the language of its address", async () => {
  const { p, close } = await open("/terms/saga-pattern/");
  await p.click(".lang a:not([aria-current])"); await p.waitForURL("**/zh/terms/saga-pattern/"); assert.equal(await p.getAttribute("html", "lang"), "zh-CN");
  await p.click(".lang a:not([aria-current])"); await p.waitForURL((u) => u.pathname === "/terms/saga-pattern/"); assert.equal(await p.getAttribute("html", "lang"), "en"); await close();
  for (const [path, lang] of [["/nowhere/", "en"], ["/zh/nowhere/", "zh-CN"], ["/zh/terms/nowhere/", "zh-CN"]]) { const r = await fetch(base + path); assert.equal(r.status, 404, path); assert.match(await r.text(), new RegExp(`<html lang="${lang}"`), path); }
});
test("the finder: slash opens it, arrows move, enter goes there", async () => {
  const { p, close } = await open("/zh/");
  await p.keyboard.press("/"); await p.keyboard.type("大小不一的格子", { delay: 15 }); await p.waitForFunction(() => document.querySelector("#find-list [aria-selected=true]"));
  assert.match(await text(p, "#find-list [aria-selected=true]"), /便当/);
  await p.keyboard.press("ArrowDown"); assert.equal(await p.getAttribute("#find-list li:nth-child(2)", "aria-selected"), "true");
  await p.keyboard.press("ArrowUp"); await p.keyboard.press("Enter"); await p.waitForURL("**/zh/terms/bento-grid/"); await close();
});
test("going quickly through the results keeps two frames at most, and closing keeps none", async () => {
  const { p, close } = await open("/");
  await p.route("**/demo/**", async (r) => { await new Promise((ok) => setTimeout(ok, 400)); await r.continue().catch(() => {}); });
  await p.keyboard.press("/"); await p.keyboard.type("layout"); await p.waitForFunction(() => document.querySelectorAll("#find-list li").length > 8);
  let most = 0; for (let i = 0; i < 10; i++) { await p.keyboard.press("ArrowDown"); most = Math.max(most, await p.locator("#find-see iframe").count()); }
  assert.ok(most <= 2, `${most} frames`);
  await p.keyboard.press("Escape"); await p.waitForTimeout(900); assert.equal(await p.locator("#find-see iframe").count(), 0); await close();
});
test("the finder says so when it cannot load, and works once the network is back", async () => {
  const { p, close } = await open("/zh/"); let off = true;
  await p.route("**/words.json", (r) => (off ? r.abort() : r.continue()));
  await p.keyboard.press("/"); await p.keyboard.type("玻璃");
  await p.waitForFunction(() => document.querySelector("#find-list li")?.textContent === document.querySelector("#find").dataset.fail); assert.match(await text(p, "#find-list li"), /\p{Script=Han}/u);
  off = false; await p.keyboard.type("拟态"); await p.waitForFunction(() => document.querySelector("#find-list [aria-selected=true]")); assert.match(await text(p, "#find-list [aria-selected=true]"), /玻璃拟态/); await close();
});
test("a term: phone width, and what the copy buttons copy", async () => {
  const { p, close } = await open("/zh/terms/bento-grid/"), clip = () => p.evaluate(() => navigator.clipboard.readText());
  await p.click("[data-size=phone]"); await p.waitForFunction(() => Math.round(document.querySelector("#stage iframe").getBoundingClientRect().width) === 390);
  await p.click("[data-copy=css]"); await p.waitForFunction(() => document.querySelector("[data-copy=css]").classList.contains("is-done")); assert.match(await clip(), /^\.bento-grid/);
  await p.click("[data-copy=whole]"); await p.waitForFunction(() => document.querySelector("[data-copy=whole]").classList.contains("is-done")); assert.match(await clip(), /^<!doctype html>[\s\S]*use:start/i);
  await p.route("**/demo/**", (r) => r.fulfill({ status: 503, body: "down" })); await p.waitForSelector("[data-copy=whole]:not(.is-done)");
  await p.click("[data-copy=whole]"); await p.waitForFunction(() => { const b = document.querySelector("[data-copy=whole]"); return b.textContent === b.dataset.fail; }); assert.notEqual((await clip()).trim(), "down"); await close();
});
test("demos on a long page come near the window and go again far from it", async () => {
  const { p, close } = await open("/styles/"), frames = (n) => p.locator("[data-demo]").nth(n).locator("iframe"), last = (await p.locator("[data-demo]").count()) - 1;
  await frames(0).waitFor({ state: "attached" }); assert.equal(await frames(last).count(), 0);
  await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await frames(last).waitFor({ state: "attached" }); await frames(0).waitFor({ state: "detached" });
  await p.evaluate(() => scrollTo(0, 0)); await frames(0).waitFor({ state: "attached" }); await close();
});
test("widening the window brings the preview of the word chosen by then", async () => {
  const { p, close } = await open("/", { width: 700 });
  await p.keyboard.press("/"); await p.keyboard.type("layout"); await p.waitForFunction(() => document.querySelectorAll("#find-list li").length > 8); await p.keyboard.press("ArrowDown");
  assert.equal(await p.locator("#find-see iframe").count(), 0);
  await p.setViewportSize({ width: 1300, height: 900 }); await p.waitForSelector("#find-see p");
  const chosen = (await p.getAttribute("#find-list [aria-selected=true] a", "href")).split("/").at(-2);
  assert.equal(await p.getAttribute("#find-see .demo", "data-demo"), chosen); await close();
});
/** A page as a person opens it; a browser that says it is driven by a program is not counted. `said` is what the browser sends,
 *  `told` what comes to PostHog. Everybody has a name of their own, so nothing late from another test gets in. */
let people = 0;
async function person(path, { setup, clock = false, program = false, referer } = {}) {
  const ua = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Person/${++people}`;
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: ua, permissions: ["clipboard-read", "clipboard-write"] }), p = await c.newPage(), errors = [], out = [], said = [];
  if (!program) await c.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false })); if (setup) await c.addInitScript(setup); if (clock) await c.clock.install();
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); }); p.on("pageerror", (e) => errors.push(e.message));
  c.on("request", (r) => { if (r.url() === base + "/api/use") said.push(r.postDataJSON()); else if (!r.url().startsWith(base) && !/^(data|about):/.test(r.url())) out.push(r.url()); });
  await p.goto(base + path, { referer });
  const mine = () => got.filter((e) => e.properties.$raw_user_agent === ua);
  /** Waits until this many events have come, then a little longer for one too many. */
  const told = async (n) => { for (let i = 0; i < 200 && mine().length < n; i++) await p.waitForTimeout(25); await p.waitForTimeout(200); assert.equal(mine().length, n, mine().map((e) => e.event).join(", ")); return mine().map((e) => e.event); };
  return { p, c, errors, out, said, mine, told, last: () => mine().at(-1).properties };
}
/** The page's own clock, and whether it is in view, by hand. */
const byHand = () => { window.now = 0; performance.now = () => window.now; window.shown = "visible"; Object.defineProperty(document, "visibilityState", { get: () => window.shown }); };
const then = (p, ms, ...does) => p.evaluate(([ms, does]) => { window.now += ms; for (const d of does) if (d === "visible" || d === "hidden") { window.shown = d; document.dispatchEvent(new Event("visibilitychange")); } else dispatchEvent(new PageTransitionEvent(d, { persisted: true })); }, [ms, does]);

test("a page opened, a copy and the way out are told through our own address, and nothing is kept in the browser", async () => {
  const { p, c, errors, out, said, mine, told, last } = await person("/zh/terms/bento-grid/?who=private&gclid=private#private", { referer: "https://www.search.example/find?q=private" });
  await told(1); assert.deepEqual(said, [{ event: "$pageview", page: "term:bento-grid", path: "/zh/terms/bento-grid/", language: "zh", zone: said[0].zone, from: "www.search.example" }]);
  assert.deepEqual([last().word, last().$current_url, last().$referring_domain], ["bento-grid", base + "/zh/terms/bento-grid/", "www.search.example"]);
  await p.click("[data-copy=brief]"); await told(2); assert.equal(last().what, "brief");
  assert.deepEqual(await p.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length]), ["", 0, 0]); assert.deepEqual(await c.cookies(), []);
  await p.click(".bar__nav a"); await p.waitForURL("**/zh/styles/"); assert.deepEqual((await told(4)).toSorted(), ["$pageleave", "$pageview", "$pageview", "copied"]);
  assert.equal(mine().find((e) => e.event === "$pageleave").properties.word, "bento-grid"); const next = mine().find((e) => e.properties.page === "group:styles").properties; assert.equal("$referring_domain" in next, false);
  assert.doesNotMatch(JSON.stringify([said, mine()]), /private/); assert.deepEqual(errors, []); assert.deepEqual(out, []); await c.close();
});
test("nobody is too quick to be counted", async () => { const { p, c, told } = await person("/zh/"); await p.goto(base + "/zh/about/"); assert.deepEqual((await told(3)).toSorted(), ["$pageleave", "$pageview", "$pageview"]); await c.close(); });
test("only the time in view counts, and who comes back is counted again, whatever comes first in leaving and returning", async () => {
  const { p, c, told, last } = await person("/zh/about/", { setup: byHand, referer: "https://www.search.example/" }), left = async (n, s) => { assert.equal((await told(n)).at(-1), "$pageleave"); assert.equal(last().$prev_pageview_duration, s); }, came = async (n) => { assert.equal((await told(n)).at(-1), "$pageview"); assert.equal("$referring_domain" in last(), false); };
  await told(1); assert.equal(last().$referring_domain, "www.search.example"); await then(p, 3_000, "hidden"); await then(p, 30_000, "visible"); await then(p, 1_000, "pageshow", "visible"); await then(p, 1_000, "pagehide", "hidden", "pagehide"); await left(2, 5);
  await then(p, 3_600_000, "visible", "pageshow"); await came(3); await then(p, 4_000, "hidden", "pagehide"); await left(4, 4);
  await then(p, 1_000, "pageshow", "visible"); await came(5); await then(p, 1_000, "pagehide"); await left(6, 1); await c.close();
  const back = await person("/zh/about/", { setup: `(${byHand})(); window.shown = "hidden"` }); await then(back.p, 9_000, "pageshow"); await back.told(0); // opened in the background
  await then(back.p, 0, "visible"); await back.told(1); await then(back.p, 2_000, "pagehide"); await back.told(2); assert.equal(back.last().$prev_pageview_duration, 2); await back.c.close();
});
test("a view that the browser does not take is tried again, and its end is not told without it", async () => {
  const { p, c, told } = await person("/zh/about/", { setup: () => { const real = navigator.sendBeacon.bind(navigator); window.full = true; navigator.sendBeacon = (...x) => !window.full && real(...x); } });
  await p.evaluate(() => { window.full = false; dispatchEvent(new PageTransitionEvent("pagehide")); }); await told(0); await p.evaluate(() => dispatchEvent(new PageTransitionEvent("pageshow"))); assert.deepEqual(await told(1), ["$pageview"]); await c.close();
});
test("a search tells what was chosen; its words only when they found nothing, and never an address or a number", async () => {
  const { p, c, said, told, last } = await person("/zh/", { clock: true }), field = p.locator("#find input"); let n = 1; await told(n);
  const none = () => p.waitForFunction(() => document.querySelector("#find-list li")?.textContent === document.querySelector("#find").dataset.none), wait = () => p.clock.fastForward(1_600), vain = async (q) => { await field.fill(q); await none(); await wait(); }, shut = async () => { const heard = p.evaluate(() => new Promise((ok) => document.querySelector("#find").addEventListener("close", () => ok(), { once: true }))); await p.click("#find [data-close]"); await heard; };
  await p.keyboard.press("/"); await vain("ＱＱzzxxww"); assert.equal((await told(++n)).at(-1), "found nothing"); assert.equal(last().text, "qqzzxxww");
  await vain("zzqq"); await told(++n); await vain("qqzzxxWW"); await told(n); // the same words, told once
  const bad = ["qqzz＠zzqq", "１３８ ００１３ ８０００", "qqzz1234", "zzqq://qqzz/xxww", "qqzz.xxww/zz?qq=xx", "❶❷❸❹", "qqzz".repeat(16)];
  for (const q of bad) { await vain(q); assert.equal((await told(++n)).at(-1), "found nothing", q); assert.equal("text" in last(), false, q); }
  assert.deepEqual(said.filter((x) => x.event === "found nothing").map((x) => x.text), ["qqzzxxww", "zzqq", ...bad.map(() => undefined)]); // nor do they come as far as our own Worker
  // not finished, or given up at once: nothing
  const composition = (name) => field.evaluate((e, t) => e.dispatchEvent(new CompositionEvent(t)), name);
  await composition("compositionstart"); await vain("zzqqxx"); await told(n); await composition("compositionend"); await none(); await wait(); await told(++n); assert.equal(last().text, "zzqqxx");
  await field.fill("xxqqzz"); await none(); await shut(); await wait(); await told(n);
  await p.keyboard.press("/"); await field.fill("便当网格"); await p.waitForSelector("#find li a");
  await p.evaluate(() => addEventListener("auxclick", (ev) => ev.preventDefault(), { once: true })); const second = p.locator("#find li a").nth(1), other = (await second.getAttribute("href")).split("/").at(-2);
  await second.click({ button: "middle" }); await told(++n); // opened in a tab of its own; this page stays
  await field.press("ArrowUp"); await field.press("Enter"); await p.waitForURL("**/zh/terms/bento-grid/"); await told(n += 3);
  assert.deepEqual(said.filter((x) => x.event === "searched").map(({ zone, ...x }) => x), [[other, 2], ["bento-grid", 1]].map(([chosen, place]) => ({ event: "searched", page: "home", path: "/zh/", language: "zh", chosen, place })));
  // typed while the list of words is still on its way
  let held; const again = async () => { held = undefined; await c.unrouteAll(); await p.reload(); await told(n += 2); await c.route("**/words.json", (r) => { held = r; }); await p.keyboard.press("/"); }, // with a route in place the test browser can lose what a page says on its way out
    come = async () => { while (!held) await p.waitForTimeout(20); const there = p.waitForResponse("**/words.json"); await held.continue(); await (await there).finished(); };
  await again(); for (const q of ["wwqqzz", "zzqqww", "wwqqzz"]) await field.fill(q); await come(); await none(); await wait(); await told(++n); assert.equal(last().text, "wwqqzz");
  await again(); await field.fill("wwzzqq"); await shut(); await come(); await p.waitForTimeout(300); await wait(); await told(n); await c.close();
});
test("a look chosen on the home page is told; the turning by itself is not", async () => {
  const { p, c, told, last } = await person("/"); await p.evaluate(() => document.getAnimations().find((a) => a.animationName === "rail-go").finish()); await p.waitForFunction(() => document.querySelector("[data-world]").dataset.look === "neubrutalism"); await told(1);
  await p.click("[data-world] button[data-look=art-deco]"); assert.equal((await told(2)).at(-1), "look chosen"); assert.equal(last().look, "art-deco"); await c.close();
});
test("the way to GitHub is told, not which page there", async () => {
  const { p, c, said, told } = await person("/terms/bento-grid/"); await told(1); await p.evaluate(() => { for (const press of ["click", "auxclick"]) addEventListener(press, (ev) => ev.preventDefault()); }); // the test browser loses what a page says while it goes to another site
  const link = p.locator("main a[href^='https://github.com/']").last(); await link.click(); assert.deepEqual(await told(2), ["$pageview", "went to github"]); await link.click({ button: "middle" }); assert.equal((await told(3)).at(-1), "went to github"); await link.click({ button: "right" }); await told(3); assert.doesNotMatch(JSON.stringify(said), /github\.com/); await c.close();
});
test("the box on the about page holds at once and in every tab, until it is taken off", async () => {
  const { p, c, said, told } = await person("/zh/terms/bento-grid/"), box = await c.newPage(), too = await c.newPage(); await box.goto(base + "/zh/about/"); await too.goto(base + "/about/"); await told(3); const ticked = (is) => too.waitForFunction((x) => document.querySelector("#not-counted").checked === x, is);
  await box.check("#not-counted"); await ticked(true); await p.click("[data-copy=brief]"); await p.waitForSelector("[data-copy=brief].is-done"); await p.goto(base + "/zh/"); await box.reload(); assert.equal(await box.isChecked("#not-counted"), true); await told(3); assert.equal(said.length, 3);
  await box.uncheck("#not-counted"); await ticked(false); assert.deepEqual((await told(6)).slice(3), ["$pageview", "$pageview", "$pageview"]); await c.close(); // from here on the three pages in view count
});
test("what was done while it was not to be counted is not told afterwards", async () => {
  const { p, c, said, told, last } = await person("/zh/about/", { setup: byHand }), key = "motjuste-own-visits", field = p.locator("#find input"); await told(1); await then(p, 20_000); await p.check("#not-counted"); await then(p, 10_000, "hidden", "visible");
  await p.goto(base + "/zh/about/", { referer: "https://www.search.example/" }); await p.keyboard.press("/"); await field.fill("wwqqzz"); await p.waitForTimeout(1_700); await p.click("#find [data-close]"); await told(1);
  await then(p, 9_000); await p.uncheck("#not-counted"); await told(2); assert.equal("$referring_domain" in last(), false); await p.click("header [data-find]"); await p.locator("#find li p").waitFor(); assert.equal(await field.inputValue(), "wwqqzz"); await p.waitForTimeout(1_700); await told(2); // the words still stand there
  await p.evaluate((key) => localStorage.setItem(key, "skip"), key); await field.fill("qqwwzz"); await p.locator("#find li p").waitFor(); await p.evaluate((key) => localStorage.removeItem(key), key); await p.waitForTimeout(1_700); await told(2); // allowed again before the words are due
  await then(p, 1_000); await p.evaluate((key) => { for (const newValue of ["skip", null]) dispatchEvent(new StorageEvent("storage", { key, newValue })); }, key); await told(3); // ticked and unticked in another tab before this one heard of either
  await then(p, 2_000, "pagehide"); assert.deepEqual(await told(4), ["$pageview", "$pageview", "$pageview", "$pageleave"]); assert.equal(last().$prev_pageview_duration, 2); assert.doesNotMatch(JSON.stringify(said), /search\.example|wwqqzz|qqwwzz/); await c.close();
});
test("a source inside a house or a firm is not even said to our own Worker", async () => {
  for (const referer of ["http://192.0.2.10:8090/page", "http://intranet/page", "https://wiki.corp/page"]) { const { c, said, told } = await person("/zh/about/", { referer }); await told(1); assert.equal("from" in said[0], false, referer); await c.close(); }
});
test("without its script the box cannot be ticked, and nothing is counted", async () => {
  const c = await browser.newContext({ javaScriptEnabled: false }), p = await c.newPage(); await p.goto(base + "/zh/about/"); assert.equal(await p.isDisabled("#not-counted"), true); await c.close();
});
test("where the browser does not keep the choice, the box holds for the page and says so", async () => {
  for (const setup of [() => Object.defineProperty(window, "localStorage", { get() { throw new DOMException("no", "SecurityError"); } }), () => { Storage.prototype.setItem = () => { throw new DOMException("full", "QuotaExceededError"); }; }]) {
    const { p, c, told, errors } = await person("/zh/about/", { setup }); await told(1); assert.equal(await p.isVisible("#not-kept"), false);
    await p.check("#not-counted"); assert.equal(await p.isVisible("#not-kept"), true); await p.evaluate(() => dispatchEvent(new PageTransitionEvent("pagehide"))); await p.evaluate(() => dispatchEvent(new PageTransitionEvent("pageshow"))); await told(1); assert.equal(await p.isChecked("#not-counted"), true);
    await p.uncheck("#not-counted"); assert.equal(await p.isVisible("#not-kept"), false); await told(2); assert.deepEqual(errors, []); await c.close();
  }
});
test("a browser driven by a program says nothing", async () => { const { p, c, said, told } = await person("/zh/", { program: true }); await p.goto(base + "/zh/about/"); await told(0); assert.deepEqual(said, []); await c.close(); });
test("a page works the same when nothing can be told", async () => {
  for (const setup of [() => { navigator.sendBeacon = () => { throw new Error("no"); }; }, () => { navigator.sendBeacon = () => false; }, () => { delete Navigator.prototype.sendBeacon; }]) {
    const { p, c, errors, told } = await person("/zh/terms/liquid-glass/", { setup }); await p.click("[data-copy=brief]"); await p.waitForSelector("[data-copy=brief].is-done");
    await p.keyboard.press("/"); await p.fill("#find input", "便当网格"); await p.waitForSelector("#find li a"); await p.locator("#find input").press("Enter"); await p.waitForURL("**/zh/terms/bento-grid/"); await told(0); assert.deepEqual(errors, []); await c.close();
  }
});
test("a demo that should never have been merged can neither run code, call out, nor leave its frame", async () => {
  const { p, close } = await open("/zh/terms/bento-grid/"), headers = Object.fromEntries((await fetch(base + "/demo/tabs")).headers), out = [];
  const bad = `<!doctype html><html><head><meta http-equiv="refresh" content="1;url=https://out.example/refresh"><link rel="stylesheet" href="https://out.example/l.css">
    <style>@import "https://out.example/i.css"; @font-face { font-family: x; src: url(https://out.example/f.woff2) } body { font-family: x; background: url(https://out.example/b.png) }</style></head>
    <body><script>document.title = "ran"; top.location = "https://out.example/top"; fetch("https://out.example/s")</script><img src="https://out.example/p.png" onerror="document.title='ran'">
    <iframe src="https://out.example/frame"></iframe><form action="https://out.example/form" method="post"><input name="k" value="v"><button id="send">Send</button></form>
    <a id="up" target="_top" href="https://out.example/link">up</a><a id="new" target="_blank" href="https://out.example/new">new</a><svg><image href="https://out.example/s.png"/></svg>text</body></html>`;
  delete headers["content-length"]; delete headers["content-encoding"];
  // what really leaves the browser; a request stopped by the policy never gets here
  await p.context().route("https://out.example/**", (r) => { out.push(r.request().url()); return r.fulfill({ status: 200, body: "reached" }); });
  await p.context().route("**/demo/bad", (r) => r.fulfill({ status: 200, headers, body: bad }));
  const press = async (where, sel) => { await where.locator(sel).click({ timeout: 3000, noWaitAfter: true }); await p.waitForTimeout(300); };
  // in a page of ours
  await p.evaluate(() => { const f = document.querySelector("#stage iframe"); f.src = "/demo/bad"; }); await p.waitForTimeout(1800);
  const inside = p.frames().find((f) => f.url().endsWith("/demo/bad"));
  assert.ok(inside, "the frame moved away by itself"); for (const id of ["#send", "#up", "#new"]) await press(inside, id);
  assert.ok(p.url().endsWith("/zh/terms/bento-grid/")); assert.equal(p.context().pages().length, 1); assert.deepEqual(out, []);
  // and opened alone
  await p.goto(base + "/demo/bad"); await p.waitForTimeout(500); assert.notEqual(await p.title(), "ran"); await press(p, "#send"); assert.ok(p.url().endsWith("/demo/bad")); assert.deepEqual(out, []);
  await close();
});
