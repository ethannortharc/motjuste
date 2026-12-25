/**
 * Demos are live pages in frames, so only those near the window run: a frame
 * is put in shortly before it scrolls into view and taken out again far away.
 * sandbox="" gives a demo no scripts, no forms and no access to this page.
 * Safari paints big SVG filters slowly and the whole page waits for it: in lists
 * it gets a picture of the few demos that have one (tools/stills.cjs), and the
 * others one after the other, so that scrolling goes on in between.
 */
const safari = CSS.supports("font: -apple-system-body");
const near = new IntersectionObserver((seen) => {
  for (const s of seen) if (s.isIntersecting) ask(s.target as HTMLElement); else waiting.delete(s.target as HTMLElement);
}, { rootMargin: "500px 0px" });
const far = new IntersectionObserver((seen) => {
  for (const s of seen) if (!s.isIntersecting && !(s.target as HTMLElement).dataset.eager) s.target.querySelector("iframe")?.remove();
}, { rootMargin: safari ? "900px 0px" : "2600px 0px" });

const waiting = new Set<HTMLElement>();
let busy = false;
function ask(box: HTMLElement) {
  if (!safari || box.dataset.eager) return put(box);
  waiting.add(box);
  next();
}
function next() {
  const [box] = waiting;
  if (busy || !box) return;
  waiting.delete(box);
  put(box);
  const f = box.querySelector("iframe:not(.is-in)");
  if (!f) return next();
  busy = true;
  // A frame taken out before it has loaded never says so: go on after a while all the same.
  const go = () => { clearTimeout(late); requestAnimationFrame(() => setTimeout(() => { busy = false; next(); })); };
  const late = setTimeout(go, 1500);
  f.addEventListener("load", go, { once: true });
}
function put(box: HTMLElement) {
  if (box.querySelector("iframe, img")) return;
  box.append(safari && box.dataset.pic ? picture(box.dataset.pic) : frame(box));
}
function picture(src: string): HTMLImageElement {
  const i = document.createElement("img");
  i.alt = "";
  i.src = src;
  return i;
}
function frame(box: HTMLElement): HTMLIFrameElement {
  const f = document.createElement("iframe");
  f.setAttribute("sandbox", "");
  f.title = box.dataset.label ?? "";
  if (box.dataset.still) { f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); f.setAttribute("scrolling", "no"); }
  f.addEventListener("load", () => f.classList.add("is-in"), { once: true });
  f.src = `/demo/${box.dataset.demo}`;
  return f;
}
export function mountDemos(root: ParentNode) {
  for (const box of root.querySelectorAll<HTMLElement>("[data-demo]")) { near.observe(box); far.observe(box); }
}
/** Shows another demo in the same place; the old one leaves once the new one is in. */
export function swapDemo(box: HTMLElement, slug: string, label: string) {
  if (box.dataset.demo === slug && box.querySelector("iframe")) return;
  box.dataset.demo = slug;
  box.dataset.label = label;
  // Of several asked for in a row only the last loads; the one on show stays until then.
  for (const f of box.querySelectorAll("iframe:not(.is-in)")) f.remove();
  const old = [...box.querySelectorAll("iframe")], next = frame(box);
  old.splice(0, old.length - 1).forEach((f) => f.remove());
  next.addEventListener("load", () => setTimeout(() => old.forEach((f) => f.remove()), 380), { once: true });
  box.append(next);
}
