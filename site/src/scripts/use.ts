/**
 * Which pages are opened, and what on them is used. Each thing is sent at once
 * to our own Worker, which passes it on to PostHog (worker/index.ts, ADR-0020).
 * Nothing waits for it, nothing depends on it, and nothing about the visitor is
 * kept on the device.
 */
import { EVENTS, type Event, type With } from "../lib/said";

const NOT = "motjuste-own-visits"; // set by the box on the about page
let quiet = false; // the same, where the browser does not keep it
export const off = () => { if (quiet) return true; try { return localStorage.getItem(NOT) === "skip"; } catch { return false; } };

/** Tells that something was done, and whether the browser took it to be sent. */
export function used<E extends Event>(event: E, more: With<E> = {}): boolean {
  try {
    const { page, lang: language } = document.documentElement.dataset;
    if (!page || navigator.webdriver || off()) return false;
    return navigator.sendBeacon("/api/use", JSON.stringify({ event, page, path: location.pathname, language, zone: Intl.DateTimeFormat().resolvedOptions().timeZone, ...more }));
  } catch { return false; }
}

/** A link is followed by a click or by the middle button, which opens it in a tab of its own and tells no click. */
export function followed(on: Document | HTMLElement, does: (ev: MouseEvent) => void) {
  const press = (ev: MouseEvent) => { if (ev.type === "click" || ev.button === 1) does(ev); };
  (on as HTMLElement).addEventListener("click", press); (on as HTMLElement).addEventListener("auxclick", press);
}

/** The name of the site that led here, and nothing more of it; none when that was a page of ours, or a place inside a house or a firm. */
function site() {
  if (!document.referrer) return "$direct";
  try { const { hostname } = new URL(document.referrer); return hostname !== location.hostname && EVENTS.$pageview.from.test(hostname) ? hostname : undefined; } catch { return undefined; }
}

export function countUse() {
  // A page counts when it comes into view, so one opened in the background may wait. Left and
  // come back to, it counts again, whether the browser had kept it or loads it anew.
  let seen = false, from = site(), since: number | undefined, spent = 0;
  const forget = () => { seen = false; from = since = undefined; };
  const look = () => {
    const now = performance.now();
    if (off()) forget(); // and nothing of it is told when counting begins again
    if (document.visibilityState !== "visible") { if (since !== undefined) spent += now - since; since = undefined; return; }
    if (!seen) { seen = used("$pageview", { from }); since = undefined; spent = 0; if (seen) from = undefined; }
    since ??= now;
  };
  const leave = () => {
    if (seen) { if (since !== undefined) spent += performance.now() - since; used("$pageleave", { seconds: Math.round(spent / 1000) }); }
    seen = false; since = undefined;
  };
  document.addEventListener("visibilitychange", look); addEventListener("pageshow", look); addEventListener("pagehide", leave); look();
  addEventListener("storage", (ev) => { if (ev.key === NOT && ev.newValue) forget(); look(); }); // the box, in another tab
  followed(document, (ev) => { if ((ev.target as Element).closest("a[href^='https://github.com/']")) used("went to github"); });

  const box = document.querySelector<HTMLInputElement>("#not-counted");
  if (!box) return;
  const show = () => { box.checked = off(); };
  box.addEventListener("change", () => {
    quiet = false;
    try { if (box.checked) localStorage.setItem(NOT, "skip"); else localStorage.removeItem(NOT); } catch { quiet = box.checked; }
    document.querySelector<HTMLElement>("#not-kept")!.hidden = !quiet; look(); show();
  });
  addEventListener("pageshow", show); addEventListener("storage", show); show(); box.disabled = false;
}
