import { gsap } from "gsap";
import "./lesson-support.js";

const root = document.querySelector("[data-lesson='6']");

if (root) {
  const cells = gsap.utils.toArray("[data-cell]", root);
  const playButton = root.querySelector("[data-action='play']");
  const resetButton = root.querySelector("[data-action='reset']");
  const pattern = root.querySelector("[data-pattern]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = [];

  const on = (element, type, handler) => {
    if (!element) return;
    element.addEventListener(type, handler);
    listeners.push(() => element.removeEventListener(type, handler));
  };

  const build = () => {
    const mode = pattern?.value ?? "center";
    const from = mode === "edges" ? "edges" : mode === "random" ? "random" : "center";
    const timeline = gsap.timeline({ paused: true });

    if (reduceMotion.matches) {
      timeline.set(cells, { autoAlpha: 1, scale: 1, rotation: 0 });
      return timeline;
    }

    timeline
      .set(cells, { autoAlpha: 0, scale: 0.35, rotation: -18 })
      .to(cells, {
        keyframes: [
          { autoAlpha: 1, scale: 1.18, rotation: 6, duration: 0.24 },
          { scale: 0.92, rotation: -3, duration: 0.16 },
          { scale: 1, rotation: 0, duration: 0.2 },
        ],
        stagger: { each: 0.045, from, grid: [4, 5] },
        ease: "none",
      })
      .to(cells, { backgroundColor: "#22d3ee", stagger: { amount: 0.35, from: "end" } }, "<0.15")
      .to(cells, { backgroundColor: "#164e63", duration: 0.35 });

    return timeline;
  };

  let choreography = build();
  const rebuild = () => {
    choreography.kill();
    gsap.set(cells, { clearProps: "all" });
    choreography = build();
  };
  const play = () => {
    rebuild();
    choreography.play(0);
  };
  const reset = () => {
    choreography.pause(0).kill();
    gsap.set(cells, { clearProps: "all" });
    choreography = build();
  };

  on(playButton, "click", play);
  on(resetButton, "click", reset);
  on(pattern, "change", play);
  on(reduceMotion, "change", rebuild);

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      listeners.forEach((remove) => remove());
      choreography.kill();
      gsap.killTweensOf(cells);
      gsap.set(cells, { clearProps: "all" });
    });
  }
}
