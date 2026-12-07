import { gsap } from "gsap";
import "./lesson-support.js";

const root = document.querySelector("[data-lesson='10']");

if (root) {
  const components = gsap.utils.toArray("[data-reveal-card]", root);
  const listeners = [];
  const contexts = [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function createCardTimeline(element, options = {}) {
    const { distance = 28, accent = "#22d3ee" } = options;
    const title = element.querySelector("[data-title]");
    const copy = element.querySelector("[data-copy]");
    const timeline = gsap.timeline({ paused: true });
    if (reduceMotion.matches) return timeline.set([title, copy], { autoAlpha: 1, clearProps: "transform" });
    return timeline
      .from(title, { x: -distance, autoAlpha: 0, duration: 0.35 })
      .from(copy, { y: distance, autoAlpha: 0, duration: 0.4 }, "<0.12")
      .to(element, { borderColor: accent, duration: 0.25 }, "<");
  }

  components.forEach((component, index) => {
    const context = gsap.context((self) => {
      let timeline = createCardTimeline(component, { distance: 22 + index * 18 });
      const replay = component.querySelector("[data-card-replay]");
      const replaySafely = self.contextSafe(() => timeline.restart());
      replay?.addEventListener("click", replaySafely);
      listeners.push(() => replay?.removeEventListener("click", replaySafely));
      timeline.play();
    }, component);
    contexts.push(context);
  });

  const rebuild = () => window.location.reload();
  reduceMotion.addEventListener("change", rebuild);
  listeners.push(() => reduceMotion.removeEventListener("change", rebuild));

  if (import.meta.hot) import.meta.hot.dispose(() => {
    listeners.forEach((remove) => remove());
    contexts.forEach((context) => context.revert());
  });
}
