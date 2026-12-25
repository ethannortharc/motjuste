import { swapDemo } from "./demos";

/** Pointing at a word shows it; scrolling on shows the first word of the group that comes up. */
const point = document.querySelector<HTMLElement>("[data-point]");
if (point) {
  const link = point.querySelector<HTMLAnchorElement>("[data-stage-link]")!, demo = link.querySelector<HTMLElement>(".demo")!;
  const words = [...point.querySelectorAll<HTMLAnchorElement>("[data-show]")];
  let on: HTMLAnchorElement | undefined, wait = 0;
  const show = (a: HTMLAnchorElement) => {
    clearTimeout(wait);
    if (a === on || !link.offsetWidth) return; // a phone has a picture in each group instead
    on?.classList.remove("is-on"); on = a; a.classList.add("is-on");
    link.href = a.href; link.querySelector("[data-stage-name]")!.textContent = a.textContent; link.querySelector("[data-stage-def]")!.textContent = a.dataset.def!;
    swapDemo(demo, a.dataset.show!, a.textContent!);
  };
  // a word only brushed on the way to another is not loaded
  for (const a of words) { a.addEventListener("pointerenter", () => { clearTimeout(wait); wait = window.setTimeout(() => show(a), 90); }); a.addEventListener("pointerleave", () => clearTimeout(wait)); a.addEventListener("focus", () => show(a)); }
  const middle = new IntersectionObserver((seen) => {
    if (link.matches(":focus-visible") || point.querySelector("[data-show]:focus-visible, [data-show]:hover")) return; // scrolling does not take away what the pointer or the key is on
    for (const s of seen) if (s.isIntersecting && !(s.target as HTMLElement).contains(on ?? null)) show(s.target.querySelector<HTMLAnchorElement>("[data-show]")!);
  }, { rootMargin: "-42% 0px -56% 0px" });
  point.querySelectorAll("[data-group]").forEach((g) => middle.observe(g));
  show(words[0]);
  // a phone turned on its side, a window made wider: the picture is there again, for the word chosen by then
  let had = link.offsetWidth > 0;
  new ResizeObserver(() => { const has = link.offsetWidth > 0; if (has && !had) show(point.querySelector<HTMLAnchorElement>("[data-show]:focus-visible") ?? on ?? words[0]); had = has; }).observe(point);
}

const gallery = document.querySelector<HTMLElement>("[data-gallery]");
if (gallery) {
  const row = gallery.querySelector<HTMLElement>(".gallery__row")!, calm = matchMedia("(prefers-reduced-motion: reduce)");
  gallery.querySelectorAll<HTMLButtonElement>("[data-go]").forEach((b) => b.addEventListener("click", () => {
    const step = (row.children[1] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft;
    row.scrollBy({ left: step * +b.dataset.go!, behavior: calm.matches ? "auto" : "smooth" });
  }));
}
