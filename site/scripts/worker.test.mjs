// The Worker that passes visits on: what goes to PostHog, and what never does. PostHog is played by a function.
import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.ts";
import { EVENTS } from "../src/lib/said.ts";

const SITE = "https://motjuste.example", env = { COUNTED_SITE: "motjuste.example", POSTHOG_HOST: "https://posthog.example", POSTHOG_TOKEN: "phc_test" };
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36";
const real = { fetch: globalThis.fetch, error: console.error };
let sent, log, posthog;
beforeEach(() => { sent = []; log = []; posthog = () => new Response("{}"); globalThis.fetch = async (url, init) => { sent.push({ url, ...init, body: JSON.parse(init.body) }); return posthog(); }; console.error = (...x) => log.push(x.join(" ")); });
afterEach(() => { globalThis.fetch = real.fetch; console.error = real.error; });

const always = { page: "term:bento-grid", path: "/zh/terms/bento-grid/", language: "zh", zone: "Asia/Shanghai" }, view = { event: "$pageview", ...always };
const say = async (body, { site = SITE, cf = { country: "JP" }, method = "POST", at = "/api/use", ...headers } = {}) => {
  const given = Object.entries({ Origin: site, "User-Agent": MAC, "CF-Connecting-IP": "203.0.113.7", ...headers }).filter(([, v]) => v !== undefined);
  const request = new Request(site + at, { method, headers: given, body: method === "GET" ? undefined : typeof body === "string" || body instanceof Uint8Array ? body : JSON.stringify(body) });
  return (await worker.fetch(Object.assign(request, { cf }), env)).status;
};
/** What PostHog gets with everything that is done on that page. */
const ALL = {
  $cookieless_mode: true, $ip: "203.0.113.7", $raw_user_agent: MAC, $host: "motjuste.example", $timezone: "Asia/Shanghai", $process_person_profile: false,
  $current_url: SITE + "/zh/terms/bento-grid/", $pathname: "/zh/terms/bento-grid/",
  $geoip_disable: true, $geoip_country_code: "JP", $geoip_country_name: "Japan", $device_type: "Desktop", $os: "Mac OS X", $browser: "Chrome",
  page: "term:bento-grid", language: "zh", word: "bento-grid",
};

test("this is all that PostHog is sent, and how", async () => {
  assert.equal(await say({ ...view, from: "www.search.example" }, { Cookie: "a=b", Authorization: "Bearer x", Referer: SITE + "/zh/terms/bento-grid/?who=me" }), 204);
  assert.equal(sent.length, 1); const [{ url, method, headers, body }] = sent;
  assert.deepEqual([url, method, headers], ["https://posthog.example/i/v0/e/", "POST", { "Content-Type": "application/json" }]);
  assert.deepEqual(body, { api_key: "phc_test", event: "$pageview", distinct_id: "$posthog_cookieless", properties: { ...ALL, $referring_domain: "www.search.example" } });
});
test("each event takes along what is its own, and nothing of the others", async () => {
  const everything = { from: "www.search.example", seconds: 42, what: "brief", chosen: "liquid-glass", place: 2, text: "流体边框", look: "art-deco", found: 9, more: "private" };
  const own = {
    $pageview: { $referring_domain: "www.search.example" }, $pageleave: { $prev_pageview_pathname: "/zh/terms/bento-grid/", $prev_pageview_duration: 42 }, copied: { what: "brief" },
    searched: { chosen: "liquid-glass", place: 2 }, "found nothing": { text: "流体边框" }, "look chosen": { look: "art-deco" }, "went to github": {},
  };
  assert.deepEqual(Object.keys(own), Object.keys(EVENTS));
  for (const [event, its] of Object.entries(own)) { sent.length = 0; assert.equal(await say({ event, ...always, ...everything }), 204); assert.equal(sent[0].body.event, event); assert.deepEqual(sent[0].body.properties, { ...ALL, ...its }, event); }
  sent.length = 0; await say({ event: "look chosen", page: "home", path: "/", language: "en", look: "art-deco" }); const { page, $pathname, $current_url, language } = sent[0].body.properties;
  assert.deepEqual([page, $pathname, $current_url, language, "word" in sent[0].body.properties, "$timezone" in sent[0].body.properties], ["home", "/", SITE + "/", "en", false, false]);
});
test("what does not have its form is left out", async () => {
  const left = async (event, name, values, as) => { for (const v of values) { sent.length = 0; assert.equal(await say({ event, ...always, [name]: v }), 204, String(v)); assert.equal(as in sent[0].body.properties, false, String(v)); } };
  await left("$pageview", "from", ["https://www.search.example/?q=private", "192.0.2.38", "10.0.0.1", "[::1]", "::1", "localhost", "intranet", "wiki.corp", "wiki.intra", "nas.local", "router.home.arpa", "", null, ["a.example"]], "$referring_domain");
  await left("$pageview", "zone", ["somewhere else", "<b>", 0.5], "$timezone"); await left("$pageleave", "seconds", [-1, 1.5, "", 1e9, "soon"], "$prev_pageview_duration");
  await left("copied", "what", ["<b>", "all of it"], "what"); await left("searched", "chosen", ["Liquid Glass", "a/b"], "chosen"); await left("searched", "place", [-1, 100, "first"], "place"); await left("look chosen", "look", ["a b"], "look");
  // nothing that could be an address or a number of somebody's
  await left("found nothing", "text", ["138 0013 8000", "13800138000", "12-34", "１２３４", "١٢٣٤", "❶❷❸❹", "➀➁➂➃", "一三八零零一三八", "一三八 零零一 三八 零零零", "13八零", "zzqq。hk", "a@b", "a＠b", "https://a.example/b", "//a.example/b", "a.example/b?c=d", "a.example", "10.0.0.1", "a_b", "a=b", "<b>", "x".repeat(61), "", " \n"], "text");
  for (const text of ["流体边框", "rfc 822", "the border that seems to flow, like water, round the card", "像水一样流动的边框。", "q&a", "c++", "l’heure bleue", "ガラス"]) { sent.length = 0; await say({ event: "found nothing", ...always, text }); assert.equal(sent[0].body.properties.text, text); }
  for (const from of ["$direct", "www.google.com", "t.co", "xn--fiqs8s.xn--fiqs8s", "com.google.android.gm", "my_site.example.co.uk"]) { sent.length = 0; await say({ ...view, from }); assert.equal(sent[0].body.properties.$referring_domain, from); }
  for (const seconds of [0, 999_999]) { sent.length = 0; await say({ event: "$pageleave", ...always, seconds }); assert.equal(sent[0].body.properties.$prev_pageview_duration, seconds); }
});
test("other sites, other events and junk go nowhere", async () => {
  for (const Origin of ["https://evil.example", "null", undefined]) assert.equal(await say(view, { Origin }), 403);
  for (const bad of ["not json", "null", "[]", "3", '"$pageview"', {}, [view], { ...view, event: "$identify" }, { ...view, event: "toString" }, { ...view, event: ["$pageview"] }, { ...view, page: "" }, { ...view, language: "fr" }]) assert.equal(await say(bad), 400, JSON.stringify(bad));
  for (const path of ["/zh/?q=private", "/zh/#private", "//other.example/", "//other/", "https://other.example/", "zh/", "/zh", ""]) assert.equal(await say({ ...view, path }), 400, path);
  const text = new TextEncoder().encode(JSON.stringify({ event: "found nothing", ...always, text: "流体边框" })), cut = new Uint8Array([...text.slice(0, -3), ...text.slice(-2)]); // the last character has lost a byte
  assert.equal(await say(text), 204); assert.equal(sent.length, 1); assert.equal(await say(cut), 400);
  assert.equal(await say("x".repeat(2_001)), 413); assert.equal(await say(view, { method: "GET" }), 404); for (const at of ["/api/use/", "/api/stats", "/api/"]) assert.equal(await say(view, { at }), 404);
  assert.equal(sent.length, 1);
});
test("copies of the site, previews and robots are not counted; people are", async () => {
  for (const site of ["https://somebody.example", "https://preview.motjuste.example", "http://127.0.0.1:4331"]) assert.equal(await say(view, { site }), 204);
  for (const ua of ["", "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2)", "Mozilla/5.0 (X11; Linux x86_64) HeadlessChrome/146.0.0.0", "facebookexternalhit/1.1", "meta-externalagent/1.1", "Mozilla/5.0 (compatible; bingpreview/2.0)", "Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)", "Mozilla/5.0 (compatible; Baiduspider/2.0)", "Mozilla/5.0 (Linux; Android 11) Chrome-Lighthouse"]) assert.equal(await say(view, { "User-Agent": ua }), 204, ua);
  assert.deepEqual(sent, []);
  for (const more of ["ExampleApp/1.0 (ExternalBrowser)", "ExamplePreview/1.0", "GSA/380.0"]) { sent.length = 0; await say(view, { "User-Agent": `${MAC} ${more}` }); assert.equal(sent.length, 1, more); }
});
test("the usual devices are told apart", async () => {
  for (const [ua, ...is] of [
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1", "Mobile", "iOS", "Mobile Safari"],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148", "Mobile", "iOS", "Mobile Safari"], // inside another app
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.60 NetType/WIFI Language/zh_CN", "Mobile", "iOS", "WeChat"],
    ["Mozilla/5.0 (Linux; Android 14; CUBOT NOTE 50) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Mobile Safari/537.36", "Mobile", "Android", "Chrome"],
    ["Mozilla/5.0 (Linux; Android 15; SM-X910) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Safari/537.36", "Tablet", "Android", "Samsung Internet"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0", "Desktop", "Windows", "Microsoft Edge"],
    ["Mozilla/5.0 (X11; Linux x86_64; rv:148.0) Gecko/20100101 Firefox/148.0", "Desktop", "Linux", "Firefox"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15", "Desktop", "Mac OS X", "Safari"],
  ]) { sent.length = 0; await say(view, { "User-Agent": ua }); const { $device_type, $os, $browser } = sent[0].body.properties; assert.deepEqual([$device_type, $os, $browser], is, ua); }
});
test("without a country none is made up", async () => {
  for (const cf of [null, {}, { country: "T1" }, { country: "XX" }]) { sent.length = 0; assert.equal(await say(view, { cf }), 204); assert.equal(Object.keys(sent[0].body.properties).some((k) => k.startsWith("$geoip_country")), false); }
});
test("when PostHog refuses or cannot be reached, the log holds nothing that a visitor said", async () => {
  for (const fails of [() => new Response("no: 流体边框 203.0.113.7", { status: 429 }), () => { throw new TypeError("could not send 流体边框"); }]) {
    posthog = fails; log.length = 0; assert.equal(await say({ event: "found nothing", ...always, text: "流体边框" }), 502);
    assert.equal(log.length, 1); assert.match(log[0], /^posthog (429|TypeError)$/);
  }
});
