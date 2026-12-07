import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./lesson-support.js";

gsap.registerPlugin(ScrollTrigger);

const root = document.querySelector("[data-lesson='8']");

if (root) {
  const panel = root.querySelector("[data-scroll-panel]");
  const bar = root.querySelector("[data-scroll-progress]");
  const markers = root.querySelector("[data-markers]");
  const refresh = root.querySelector("[data-refresh]");
  const listeners = [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let tween;

  const build = () => {
    tween?.scrollTrigger?.kill();
    tween?.kill();
    gsap.set(panel, { clearProps: "all" });
    tween = gsap.fromTo(panel, { xPercent: reduceMotion.matches ? 0 : -35, autoAlpha: 0.35 }, {
      xPercent: 0,
      autoAlpha: 1,
      ease: "none",
      scrollTrigger: {
        trigger: panel,
        start: "top 80%",
        end: "bottom 35%",
        scrub: reduceMotion.matches ? false : 0.6,
        toggleActions: "play none none reverse",
        markers: Boolean(markers?.checked),
        invalidateOnRefresh: true,
        onUpdate: (self) => { if (bar) bar.value = self.progress; },
      },
    });
  };
  const on = (element, type, handler) => {
    if (!element) return;
    element.addEventListener(type, handler);
    listeners.push(() => element.removeEventListener(type, handler));
  };

  build();
  on(markers, "change", build);
  on(refresh, "click", () => ScrollTrigger.refresh());
  on(reduceMotion, "change", build);

  if (import.meta.hot) import.meta.hot.dispose(() => {
    listeners.forEach((remove) => remove());
    tween?.scrollTrigger?.kill();
    tween?.kill();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    gsap.set(panel, { clearProps: "all" });
  });
}
