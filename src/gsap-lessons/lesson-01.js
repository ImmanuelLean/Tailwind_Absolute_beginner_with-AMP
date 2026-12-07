import { gsap } from "gsap";
import "./lesson-support.js";

const aborter = new AbortController();
const root = document.querySelector("main");
const $ = (selector) => root?.querySelector(selector) ?? null;
const comet = $("#comet");
const distance = $("#distance");
const duration = $("#duration");
const distanceOut = $("#distance-out");
const durationOut = $("#duration-out");
const replay = $("#replay");
let tween;

function run() {
  if (!comet || !distance || !duration) return;
  tween?.kill();
  gsap.set(comet, { x: 0 });
  tween = gsap.to(comet, {
    x: Number(distance.value), // property: the destination GSAP interpolates toward
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Number(duration.value),
    ease: "power1.inOut", // special configuration; not a CSS property
  });
}

function updateLabels() {
  if (distanceOut) distanceOut.textContent = `${distance?.value ?? 0}px`;
  if (durationOut) durationOut.textContent = `${duration?.value ?? 0}s`;
}

distance?.addEventListener("input", updateLabels, { signal: aborter.signal });
duration?.addEventListener("input", updateLabels, { signal: aborter.signal });
replay?.addEventListener("click", run, { signal: aborter.signal });
updateLabels();
run();

if (import.meta.hot) import.meta.hot.dispose(() => {
  aborter.abort();
  tween?.kill();
});
