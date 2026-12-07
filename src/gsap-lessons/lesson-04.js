import { gsap } from "gsap";
import "./lesson-support.js";

const aborter = new AbortController();
const root = document.querySelector("main");
const $ = (selector) => root?.querySelector(selector) ?? null;
let animations = [];

function demonstrate() {
  animations.forEach((a) => a.kill());
  animations = [];
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
  const to = $("#state-to");
  const from = $("#state-from");
  const fromTo = $("#state-fromto");
  const cards = [to, from, fromTo].filter(Boolean);
  if (!cards.length) return;
  gsap.set(cards, { clearProps: "all" }); // restore each CSS baseline first
  if (to) animations.push(gsap.to(to, { x: 90, rotation: 12, duration }));
  if (from) animations.push(gsap.from(from, { x: -90, autoAlpha: 0, duration }));
  if (fromTo) animations.push(gsap.fromTo(fromTo,
    { x: -70, backgroundColor: "#064e3b" },
    { x: 90, backgroundColor: "#34d399", duration }
  ));
}

$("#state-play")?.addEventListener("click", demonstrate, { signal: aborter.signal });
demonstrate();
if (import.meta.hot) import.meta.hot.dispose(() => { aborter.abort(); animations.forEach((a) => a.kill()); });
