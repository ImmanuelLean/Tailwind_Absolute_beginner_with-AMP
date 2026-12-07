import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import "./lesson-support.js";

gsap.registerPlugin(Flip);
const root = document.querySelector("[data-lesson='13']");
if (root) {
  const gallery = root.querySelector("[data-gallery]");
  const toggle = root.querySelector("[data-toggle]");
  const filter = root.querySelector("[data-filter]");
  const reset = root.querySelector("[data-reset]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const originalOrder = gallery ? [...gallery.children] : [];
  let flip;

  const setLayout = (layout, animate = true) => {
    if (!gallery) return;
    const state = Flip.getState(gallery.children);
    gallery.dataset.layout = layout;
    gallery.classList.toggle("grid-cols-2", layout === "grid");
    gallery.classList.toggle("md:grid-cols-3", layout === "grid");
    gallery.classList.toggle("grid-cols-1", layout === "list");
    gallery.querySelectorAll("[data-card]").forEach((card) => card.classList.toggle("md:flex", layout === "list"));
    if (toggle) { toggle.textContent = layout === "grid" ? "Switch to list" : "Switch to gallery"; toggle.setAttribute("aria-pressed", String(layout === "list")); }
    flip?.kill();
    if (animate && !reduced.matches) flip = Flip.from(state, { duration: 0.7, ease: "power2.inOut", absolute: true, scale: true, nested: true, prune: true, stagger: 0.04 });
  };
  const onToggle = () => setLayout(gallery?.dataset.layout === "grid" ? "list" : "grid");
  const onFilter = () => {
    if (!gallery) return;
    const cards = [...gallery.querySelectorAll("[data-card]")];
    const night = cards.at(-1);
    if (!night) return;
    const state = Flip.getState(cards);
    const hidden = night.style.display !== "none";
    night.style.display = hidden ? "none" : "";
    filter?.setAttribute("aria-pressed", String(hidden));
    if (filter) filter.textContent = hidden ? "Show Night" : "Hide Night";
    flip?.kill();
    if (!reduced.matches) flip = Flip.from(state, {
      duration: 0.55, ease: "power2.inOut", absolute: true, scale: true, nested: true, prune: true,
      onEnter: (elements) => gsap.fromTo(elements, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.35 }),
      onLeave: (elements) => gsap.to(elements, { autoAlpha: 0, scale: 0.8, duration: 0.25 })
    });
  };
  const onReset = () => {
    flip?.kill();
    originalOrder.forEach((item) => gallery?.append(item));
    originalOrder.forEach((item) => { item.style.display = ""; });
    filter?.setAttribute("aria-pressed", "false");
    if (filter) filter.textContent = "Hide Night";
    setLayout("grid", false);
    gsap.set(originalOrder, { clearProps: "all" });
  };
  toggle?.addEventListener("click", onToggle);
  filter?.addEventListener("click", onFilter);
  reset?.addEventListener("click", onReset);
  const context = gsap.context(() => setLayout("grid", false), root);
  const cleanup = () => { toggle?.removeEventListener("click", onToggle); filter?.removeEventListener("click", onFilter); reset?.removeEventListener("click", onReset); flip?.kill(); context.revert(); originalOrder.forEach((item) => { item.style.display = ""; }); };
  addEventListener("pagehide", cleanup, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
