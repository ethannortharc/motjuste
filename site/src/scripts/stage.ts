/** Desktop or phone: the same running demo at another width. */
const stage = document.querySelector<HTMLElement>("[data-stage]");
stage?.addEventListener("click", (ev) => {
  const b = (ev.target as Element).closest<HTMLButtonElement>("[data-size]");
  if (!b) return;
  for (const x of stage.querySelectorAll("[data-size]")) x.setAttribute("aria-pressed", String(x === b));
  stage.querySelector(".stage__view")!.classList.toggle("is-phone", b.dataset.size === "phone");
});
