import { used } from "./use";

/**
 * The opening: the same interface under one word after another. The old look
 * lies on top as a copy and is wiped off, so half way through both are to be
 * seen on the same buttons. Turning goes on by itself until the visitor chooses.
 */
const hero = document.querySelector<HTMLElement>("[data-hero]");
if (hero) {
  const world = hero.querySelector<HTMLElement>("[data-world]")!, player = hero.querySelector<HTMLElement>("[data-player]")!;
  const word = hero.querySelector<HTMLAnchorElement>("[data-word]")!, stop = hero.querySelector<HTMLButtonElement>("[data-stop]")!;
  const set = [...hero.querySelectorAll<HTMLButtonElement>("button[data-look]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), page = document.documentElement;
  let chosen = false, at = 0, tone = set[0].dataset.tone!, over = true;

  const bar = () => { if (over) page.dataset.over = tone; else delete page.dataset.over; };
  function show(i: number) {
    if (i === at) return;
    const b = set[i];
    world.parentElement!.querySelectorAll(".is-leaving").forEach((x) => x.remove());
    if (!calm.matches) {
      const old = world.cloneNode(true) as HTMLElement;
      old.classList.add("is-leaving"); old.inert = true; old.setAttribute("aria-hidden", "true"); old.removeAttribute("data-world");
      hero!.append(old);
      old.querySelector(".rail")!.scrollLeft = world.querySelector(".rail")!.scrollLeft;
      const wipe = old.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], { duration: 1150, easing: "cubic-bezier(0.65, 0, 0.2, 1)", fill: "forwards" });
      wipe.finished.then(() => old.remove(), () => old.remove());
      // Safari needs a third of a second to paint the glass: that passes while nothing moves yet
      wipe.pause(); requestAnimationFrame(() => requestAnimationFrame(() => { const mine = () => { if (set[at] === b) bar(); }; if (!old.isConnected) return mine(); wipe.play(); setTimeout(mine, 260); }));
    }
    at = i; tone = b.dataset.tone!;
    set.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    world.dataset.look = b.dataset.look!;
    word.textContent = b.textContent; word.href = b.dataset.to!;
    const rail = b.parentElement!; // on a phone the row is longer than the window
    if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: calm.matches ? "auto" : "smooth" });
    // the bar follows when the edge has passed half of it; at once when there is no wipe, or when it was cut short
    if (calm.matches) bar();
  }
  const go = (on: boolean) => { hero.classList.toggle("is-going", on); hero.classList.toggle("is-stopped", !on); stop.setAttribute("aria-pressed", String(on)); };
  set.forEach((b, i) => b.addEventListener("click", () => { chosen = true; go(false); show(i); used("look chosen", { look: b.dataset.look! }); }));
  stop.addEventListener("click", () => { chosen = hero.classList.contains("is-going"); go(!chosen); });
  // the line above the chosen word is the clock: when it has run its length, the next word is on
  world.addEventListener("animationend", (ev) => { if (ev.animationName === "rail-go" && hero.classList.contains("is-going")) show((at + 1) % set.length); });
  // who asked the system for less motion chooses by hand, and has no button for the turning (worlds.css)
  go(!calm.matches); calm.addEventListener("change", () => { go(!calm.matches && !chosen); if (calm.matches) { hero.querySelectorAll(".is-leaving").forEach((x) => x.remove()); bar(); } });

  const held = new Set<string>(), hold = (why: string, on: boolean) => { if (on) held.add(why); else held.delete(why); hero.classList.toggle("is-held", held.size > 0); };
  player.addEventListener("pointerenter", () => hold("pointer", true)); player.addEventListener("pointerleave", () => hold("pointer", false));
  hero.addEventListener("focusin", (ev) => hold("focus", (ev.target as Element).matches(":focus-visible"))); hero.addEventListener("focusout", () => hold("focus", false));
  const seen = () => hold("hidden", document.visibilityState !== "visible");
  document.addEventListener("visibilitychange", seen); seen();
  new MutationObserver(() => hold("finder", !!document.querySelector("dialog[open]"))).observe(document.querySelector("#find")!, { attributeFilter: ["open"] });
  new IntersectionObserver((all) => hold("away", all.at(-1)!.intersectionRatio < 0.35), { threshold: [0, 0.35, 0.36] }).observe(hero);
  // the bar above takes the colours of the look for as long as it lies over it
  const top = () => { const is = hero.getBoundingClientRect().bottom > 60; if (is !== over) { over = is; bar(); } };
  addEventListener("scroll", top, { passive: true }); addEventListener("pageshow", top); top();

  // the glass bends a second copy of the picture behind it, laid exactly over the first
  const lens = () => {
    const w = world.getBoundingClientRect(), p = player.getBoundingClientRect(), px = (k: string, v: number) => player.style.setProperty(k, `${v}px`);
    px("--lx", w.left - p.left); px("--ly", w.top - p.top); px("--lw", w.width); px("--lh", w.height); player.classList.add("has-lens");
  };
  let wide = world.offsetWidth;
  new ResizeObserver(() => {
    // the glass of the old look was laid for the old width; the height may change with the look itself and does not cut the wipe short
    if (world.offsetWidth !== wide) { wide = world.offsetWidth; hero.querySelectorAll(".is-leaving").forEach((x) => x.remove()); }
    lens(); top();
  }).observe(world); lens();

  // the player works, though nothing is heard
  const pos = player.querySelector<HTMLInputElement>("[data-at]")!, now = player.querySelector("[data-now]")!, play = player.querySelector<HTMLButtonElement>("[data-play]")!, like = player.querySelector<HTMLButtonElement>("[data-like]")!, again = player.querySelector<HTMLInputElement>("[data-again]")!;
  let beat = 0;
  const put = (s: number) => { pos.value = String(s); const v = +pos.value; pos.style.setProperty("--at", `${(v / +pos.max) * 100}%`); now.textContent = `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`; };
  const run = (on: boolean) => { clearInterval(beat); play.setAttribute("aria-pressed", String(on)); if (on) beat = window.setInterval(() => { put(+pos.value + 1); if (+pos.value >= +pos.max) { if (again.checked) put(0); else run(false); } }, 1000); };
  put(+pos.value);
  pos.addEventListener("input", () => put(+pos.value));
  play.addEventListener("click", () => { const on = play.getAttribute("aria-pressed") !== "true"; if (on && +pos.value >= +pos.max) put(0); run(on); });
  like.addEventListener("click", () => like.setAttribute("aria-pressed", String(like.getAttribute("aria-pressed") !== "true")));
  player.querySelectorAll<HTMLButtonElement>("[data-to]").forEach((b) => b.addEventListener("click", () => put(+b.dataset.to!)));
}
