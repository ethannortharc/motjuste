import { mountDemos } from "./demos";
import { finder } from "./find";
import { countUse, used } from "./use";

mountDemos(document);
finder();
countUse();

/** Copy buttons: data-copy names the element whose text is copied. */
document.addEventListener("click", async (ev) => {
  const b = (ev.target as Element).closest<HTMLButtonElement>("button[data-copy]");
  if (!b) return;
  const from = document.getElementById(b.dataset.copy!);
  const was = b.dataset.was ?? (b.dataset.was = b.textContent!);
  try {
    let text = from?.textContent ?? "";
    if (from?.dataset.src) {
      const r = await fetch(from.dataset.src);
      if (!r.ok) throw new Error(String(r.status));
      text = await r.text();
    }
    await navigator.clipboard.writeText(text.trim() + "\n");
    b.textContent = b.dataset.done!;
    b.classList.add("is-done");
    used("copied", { what: b.dataset.copy! });
  } catch {
    b.textContent = b.dataset.fail!;
  }
  setTimeout(() => { b.textContent = was; b.classList.remove("is-done"); }, 1800);
});
