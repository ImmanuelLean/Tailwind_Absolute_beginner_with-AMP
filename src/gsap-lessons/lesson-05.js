import { gsap } from "gsap";
import "./lesson-support.js";

const aborter = new AbortController();
const root = document.querySelector("main");
const $ = (selector) => root?.querySelector(selector) ?? null;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const timeline = gsap.timeline({ paused: true, defaults: { duration: reduced ? 0 : 0.55, ease: "power2.out" } });
const title = $("#scene-title");
const copy = $("#scene-copy");
const image = $("#scene-image");
const actionButton = $("#scene-action");

if ($("#scene") && title && copy && image && actionButton) {
  timeline
    .addLabel("open")
    .from(title, { y: 24, autoAlpha: 0 })
    .from(copy, { y: 18, autoAlpha: 0 }, "<0.15")
    .from(image, { scale: 0.75, autoAlpha: 0 }, ">-0.2")
    .from(actionButton, { y: 12, autoAlpha: 0 }, "open+=0.75")
    .addLabel("complete");
}

const actions = {
  play: () => timeline.play(),
  pause: () => timeline.pause(),
  reverse: () => timeline.reverse(),
  restart: () => timeline.restart(),
  reset: () => timeline.pause(0), // exact, deterministic initial timeline state
};
for (const [name, action] of Object.entries(actions)) {
  $(`[data-action="${name}"]`)?.addEventListener("click", action, { signal: aborter.signal });
}
if (import.meta.hot) import.meta.hot.dispose(() => { aborter.abort(); timeline.kill(); });
