import { EVENTS } from "../lib/said";
import { build, flat, search, type Index, type Row } from "../lib/search";
import { swapDemo } from "./demos";
import { followed, off, used } from "./use";

export function finder() {
  const box = document.querySelector<HTMLDialogElement>("#find")!;
  const input = box.querySelector("input")!, list = box.querySelector("ul")!, see = box.querySelector<HTMLElement>("#find-see")!;
  const zh = document.documentElement.dataset.lang === "zh";
  let index: Promise<Index> | undefined, rows: Row[] = [], at = 0, turn = 0, vain = 0, composing = false;
  const told = new Set<string>();
  const load = () => (index ??= fetch("/words.json").then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(build).catch((e) => { index = undefined; throw e; }));
  const text = (tag: string, cls: string, say: string) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = say; return e; };
  const note = (say: string) => { rows = []; input.removeAttribute("aria-activedescendant"); const li = document.createElement("li"); li.append(text("p", "", say)); list.replaceChildren(li); see.replaceChildren(); };

  /** Words that find nothing show what is missing. Told once, and only when they are finished and stand for a moment. */
  function missing(q: string) {
    const words = flat(q); if (composing || told.has(words)) return;
    vain = window.setTimeout(() => { if (used("found nothing", { text: EVENTS["found nothing"].text.test(words) ? words : undefined })) told.add(words); }, 1500);
  }
  async function run(typed = false) {
    clearTimeout(vain);
    const mine = ++turn, q = input.value.trim(), may = typed && !off(); // whatever is typed or closed later makes this one void
    if (!q) { rows = []; input.removeAttribute("aria-activedescendant"); list.replaceChildren(); see.replaceChildren(); return; }
    let ix: Index;
    try { ix = await load(); } catch { if (mine === turn) note(box.dataset.fail!); return; }
    if (mine !== turn) return;
    rows = search(ix, q, 14); at = 0;
    if (!rows.length) { note(box.dataset.none!); if (may) missing(q); return; }
    list.replaceChildren(...rows.map((r, i) => {
      const li = document.createElement("li"), a = document.createElement("a"), n = text("span", "card__name", zh ? r.z : r.e);
      a.href = box.dataset.base + r.s + "/"; a.tabIndex = -1;
      a.append(n, text("span", "card__def", (zh ? r.d[1] || r.d[0] : r.d[0] || r.d[1]).replace(/[*`]/g, "")));
      li.role = "option"; li.id = `find-${i}`; li.append(a);
      followed(a, () => chose(i));
      li.addEventListener("pointermove", () => { if (at !== i) pick(i, false); });
      return li;
    }));
    list.scrollTop = 0; pick(0);
  }
  function pick(i: number, scroll = true) {
    if (!rows.length) return;
    at = Math.max(0, Math.min(rows.length - 1, i));
    [...list.children].forEach((li, n) => li.setAttribute("aria-selected", String(n === at)));
    const li = list.children[at]; if (li?.id) input.setAttribute("aria-activedescendant", li.id);
    if (scroll) li?.scrollIntoView({ block: "nearest" });
    const r = rows[at]; if (!r || !see.offsetWidth) return; // no preview on a phone
    let demo = see.querySelector<HTMLElement>(".demo"), say = see.querySelector("p");
    if (!demo || !say) { demo = document.createElement("span"); demo.className = "demo demo--still"; demo.dataset.still = "true"; say = document.createElement("p"); see.replaceChildren(demo, say); }
    demo.hidden = !r.v; if (r.v) swapDemo(demo, r.s, ""); else demo.replaceChildren();
    say.textContent = (zh ? r.d[1] || r.d[0] : r.d[0] || r.d[1]).replace(/[*`]/g, "");
  }
  const chose = (i: number) => used("searched", { chosen: rows[i].s, place: i + 1 });
  const open = (q?: string) => { if (!box.open) box.showModal(); if (q !== undefined) input.value = q; input.focus(); input.select(); load().catch(() => {}); run(); };

  document.addEventListener("click", (ev) => { const b = (ev.target as Element).closest<HTMLElement>("[data-find]"); if (b) open(b.dataset.find || undefined); });
  document.addEventListener("keydown", (ev) => {
    const typing = (ev.target as Element).matches?.("input, textarea, [contenteditable]");
    if (!box.open && ((ev.key === "/" && !typing && !ev.metaKey && !ev.ctrlKey && !ev.altKey) || (ev.key === "k" && (ev.metaKey || ev.ctrlKey)))) { ev.preventDefault(); open(); }
  });
  input.addEventListener("input", () => run(true));
  input.addEventListener("compositionstart", () => { composing = true; clearTimeout(vain); });
  input.addEventListener("compositionend", () => { composing = false; run(true); });
  input.addEventListener("keydown", (ev) => {
    if (ev.isComposing || ev.keyCode === 229) return; // still choosing characters
    if (ev.key === "ArrowDown") { ev.preventDefault(); pick(at + 1); }
    if (ev.key === "ArrowUp") { ev.preventDefault(); pick(at - 1); }
    if (ev.key === "Enter" && rows[at]) { ev.preventDefault(); chose(at); location.href = box.dataset.base + rows[at].s + "/"; }
  });
  box.addEventListener("close", () => { turn++; clearTimeout(vain); see.replaceChildren(); });
  // Turning a tablet or widening the window brings the preview back, for the word chosen by then.
  let had = false;
  new ResizeObserver(() => { const has = see.offsetWidth > 0; if (has === had) return; had = has; if (!has) see.replaceChildren(); else if (box.open && rows.length) pick(at, false); }).observe(see);
  box.querySelector("[data-close]")!.addEventListener("click", () => box.close());
  box.addEventListener("click", (ev) => { if (ev.target === box) box.close(); });
}
