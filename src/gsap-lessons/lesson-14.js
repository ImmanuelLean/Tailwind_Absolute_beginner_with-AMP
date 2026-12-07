import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import "./lesson-support.js";

gsap.registerPlugin(MotionPathPlugin);
const root = document.querySelector("[data-lesson='14']");
if (root) {
  const vehicle = root.querySelector("[data-vehicle]");
  const range = root.querySelector("[data-route-progress]");
  const output = root.querySelector("[data-route-output]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let tween;
  const sync = () => {
    const value = Math.round((tween?.progress() || 0) * 100);
    if (range && document.activeElement !== range) range.value = String(value);
    if (output) output.textContent = `${value}%`;
  };
  const context = gsap.context(() => {
    if (!vehicle) return;
    gsap.set(vehicle, { transformOrigin: "50% 50%" });
    tween = gsap.to(vehicle, {
      duration: 6, paused: true, ease: "none",
      motionPath: { path: "#delivery-route", align: "#delivery-route", alignOrigin: [0.5, 0.5], autoRotate: true, start: 0, end: 1 },
      onUpdate: sync
    });
    tween.progress(reduced.matches ? 1 : 0);
  }, root);
  const actions = {
    play: () => tween?.play(), pause: () => tween?.pause(), reverse: () => tween?.reverse(), reset: () => tween?.pause(0)
  };
  const handlers = [];
  root.querySelectorAll("[data-action]").forEach((button) => {
    const fn = actions[button.dataset.action]; if (!fn) return;
    button.addEventListener("click", fn); handlers.push(() => button.removeEventListener("click", fn));
  });
  const scrub = (event) => tween?.progress(Number(event.currentTarget.value) / 100).pause();
  range?.addEventListener("input", scrub);
  const cleanup = () => { handlers.forEach((fn) => fn()); range?.removeEventListener("input", scrub); context.revert(); tween = null; };
  addEventListener("pagehide", cleanup, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
