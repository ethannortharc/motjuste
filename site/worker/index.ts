/**
 * Passes on to PostHog what the pages say about their use, so that it comes from
 * our own address and holds nothing but what src/lib/said.ts allows.
 * Only /api/* reaches this Worker (wrangler.jsonc); every page and demo is served
 * from the asset edge, so nothing here can slow down or take down reading the site.
 */
import { ALWAYS, EVENTS, type Event } from "../src/lib/said.ts";

export interface Env {
  /** The one site that is counted. A preview, or somebody's copy of the site, has another name. */
  COUNTED_SITE: string;
  POSTHOG_HOST: string;
  /** The project's token. It can only add events and is no secret. */
  POSTHOG_TOKEN: string;
}

const MOST = 2_000; // bytes; what a page says has some 250
const BOT = /(?<!cu)bot|crawl|spider|slurp|headless|lighthouse|lightpanda|cypress|prerender|bingpreview|web preview|screenshot|facebookexternal|meta-external|archiver|google-|-google|google favicon|googleother|googleweblight|chatgpt-user|screaming frog|sitebulb|siteaudit|hubspot|nessus|turnitin|deepscan/i;
const country = new Intl.DisplayNames(["en"], { type: "region" });
const reply = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

/** What the browser calls itself, roughly and in PostHog's words. */
const kind = (ua: string, of: [RegExp, string][]) => of.find(([like]) => like.test(ua))?.[1];
const DEVICE: [RegExp, string][] = [[/iPad|Tablet|Android(?!.*Mobile)/, "Tablet"], [/Mobi/, "Mobile"], [/./, "Desktop"]];
const SYSTEM: [RegExp, string][] = [[/Windows/, "Windows"], [/iPhone|iPad/, "iOS"], [/Android/, "Android"], [/Mac OS X/, "Mac OS X"], [/CrOS/, "Chrome OS"], [/Linux/, "Linux"]];
const BROWSER: [RegExp, string][] = [[/MicroMessenger/, "WeChat"], [/Edg/, "Microsoft Edge"], [/OPR\//, "Opera"], [/SamsungBrowser/, "Samsung Internet"], [/Firefox|FxiOS/, "Firefox"], [/Chrome|CriOS/, "Chrome"], [/AppleWebKit.*Mobile/, "Mobile Safari"], [/AppleWebKit/, "Safari"]];

export async function pass(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (request.headers.get("Origin") !== url.origin) return reply(403);
  if (Number(request.headers.get("Content-Length")) > MOST) return reply(413);
  const body = await request.arrayBuffer();
  if (body.byteLength > MOST) return reply(413);
  let said: Record<string, unknown> | null;
  try { said = JSON.parse(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(body)); } catch { return reply(400); }
  const event = said?.event as Event;
  if (typeof event !== "string" || !Object.hasOwn(EVENTS, event)) return reply(400);
  // of what goes with the event, whatever has the form it must have; the rest is left out
  const told: Record<string, string | number | undefined> = {};
  for (const [name, form] of Object.entries({ ...ALWAYS, ...EVENTS[event] })) { const v = said![name]; if ((typeof v === "string" || typeof v === "number") && form.test(String(v))) told[name] = v; }
  const { page, path, language, zone, from, seconds, ...more } = told;
  if (!page || !path || !language) return reply(400);

  const ua = request.headers.get("User-Agent") ?? "", land = request.cf?.country as string | undefined;
  if (url.hostname !== env.COUNTED_SITE || !ua || BOT.test(ua)) return reply(204);

  // Without cookies PostHog tells visitors apart by a mark it makes of these four and a random number that it
  // throws away after the day. The address and the browser's name go into it and are not stored.
  const mark = { $cookieless_mode: true, $ip: request.headers.get("CF-Connecting-IP"), $raw_user_agent: ua, $host: url.host, $timezone: zone };
  const properties = {
    ...mark, $process_person_profile: false,
    $current_url: url.origin + path, $pathname: path, $referring_domain: from,
    // the country is said here, and PostHog is told not to look for anything finer
    $geoip_disable: true, ...(/^(?!XX)[A-Z]{2}$/.test(land ?? "") && { $geoip_country_code: land, $geoip_country_name: country.of(land!) }),
    $device_type: kind(ua, DEVICE), $os: kind(ua, SYSTEM), $browser: kind(ua, BROWSER),
    ...(event === "$pageleave" && { $prev_pageview_pathname: path, $prev_pageview_duration: seconds }),
    page, language, word: String(page).startsWith("term:") ? String(page).slice(5) : undefined, // one word, whichever language it is read in
    ...more,
  };
  const r = await fetch(`${env.POSTHOG_HOST}/i/v0/e/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ api_key: env.POSTHOG_TOKEN, event, distinct_id: "$posthog_cookieless", properties }), signal: AbortSignal.timeout(5_000) });
  if (!r.ok) console.error("posthog", r.status); // never its answer, which may repeat what a visitor typed
  return reply(r.ok ? 204 : 502);
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST" || new URL(request.url).pathname !== "/api/use") return reply(404);
    try { return await pass(request, env); } catch (e) { console.error("posthog", (e as Error).name); return reply(502); }
  }
} satisfies ExportedHandler<Env>;
