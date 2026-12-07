import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./lesson-support.js";

gsap.registerPlugin(ScrollTrigger);
const root = document.querySelector("[data-lesson='15']");
if (root) {
  const listeners = [];
  const on = (el, type, fn) => { if (el) { el.addEventListener(type, fn); listeners.push(() => el.removeEventListener(type, fn)); } };
  let intro;
  let prefersReducedMotion = false;
  const context = gsap.context(() => {
    const q = gsap.utils.selector(root);
    intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(q("[data-dashboard-title]"), { y: 24, opacity: 0, duration: 0.55 })
      .from(q("[data-stat]"), { y: 20, opacity: 0, stagger: 0.1, duration: 0.45 }, "-=0.2")
      .from(q("[data-chart-bar]"), { scaleY: 0, transformOrigin: "bottom", stagger: 0.06, duration: 0.6 }, "<");

    const mm = gsap.matchMedia();
    mm.add({ reduce: "(prefers-reduced-motion: reduce)", wide: "(min-width: 768px)" }, ({ conditions }) => {
      prefersReducedMotion = conditions.reduce;
      if (conditions.reduce) { intro.progress(1).pause(); gsap.set(q("[data-reveal]"), { opacity: 1, clearProps: "transform" }); return; }
      intro.play();
      q("[data-reveal]").forEach((section) => gsap.from(section, {
        y: conditions.wide ? 48 : 24, opacity: 0, duration: 0.7,
        scrollTrigger: { trigger: section, start: "top 82%", once: true, markers: import.meta.env.DEV && new URLSearchParams(location.search).has("markers") }
      }));
    });

    q("[data-card]").forEach((card) => {
      const activate = () => gsap.to(card, { y: prefersReducedMotion ? 0 : -6, scale: prefersReducedMotion ? 1 : 1.02, duration: prefersReducedMotion ? 0 : 0.2, overwrite: "auto" });
      const deactivate = () => gsap.to(card, { y: 0, scale: 1, duration: prefersReducedMotion ? 0 : 0.25, overwrite: "auto" });
      on(card, "pointerenter", activate); on(card, "pointerleave", deactivate);
      on(card, "focusin", activate); on(card, "focusout", deactivate);
    });
  }, root);

  on(root.querySelector("[data-intro='replay']"), "click", () => prefersReducedMotion ? intro?.progress(1).pause() : intro?.restart());
  on(root.querySelector("[data-intro='pause']"), "click", () => intro?.paused(!intro.paused()));
  const refresh = () => ScrollTrigger.refresh();
  on(root.querySelector("[data-refresh]"), "click", refresh);
  const cleanup = () => { listeners.splice(0).forEach((fn) => fn()); context.revert(); ScrollTrigger.getAll().filter((st) => root.contains(st.trigger)).forEach((st) => st.kill()); intro = null; };
  addEventListener("pagehide", cleanup, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
