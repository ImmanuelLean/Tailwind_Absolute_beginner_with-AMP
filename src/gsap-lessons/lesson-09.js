import { gsap } from "gsap";
import "./lesson-support.js";

const root = document.querySelector("[data-lesson='9']");

if (root) {
  const card = root.querySelector("[data-feature-card]");
  const art = root.querySelector("[data-art]");
  const label = root.querySelector("[data-branch]");
  const replay = root.querySelector("[data-replay]");
  const mm = gsap.matchMedia();
  const listeners = [];
  let activeTimeline;

  mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
    const { desktop, reduce } = context.conditions;
    if (label) label.textContent = reduce ? "Reduced motion" : desktop ? "Desktop choreography" : "Mobile choreography";
    activeTimeline = gsap.timeline({ paused: true });

    if (reduce) {
      activeTimeline.set([card, art], { autoAlpha: 1, clearProps: "transform" });
    } else if (desktop) {
      activeTimeline.from(card, { x: -70, autoAlpha: 0, duration: 0.65 }).from(art, { scale: 0.75, rotation: 8, autoAlpha: 0 }, "<0.15");
    } else {
      activeTimeline.from(card, { y: 30, autoAlpha: 0, duration: 0.4 }).from(art, { autoAlpha: 0, duration: 0.25 }, "<0.1");
    }
    activeTimeline.play(0);
    return () => { activeTimeline?.kill(); };
  });

  const replayHandler = () => activeTimeline?.restart();
  replay?.addEventListener("click", replayHandler);
  if (replay) listeners.push(() => replay.removeEventListener("click", replayHandler));

  if (import.meta.hot) import.meta.hot.dispose(() => {
    listeners.forEach((remove) => remove());
    activeTimeline?.kill();
    mm.revert();
    gsap.set([card, art], { clearProps: "all" });
  });
}
