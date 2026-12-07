import { gsap } from "gsap";
import "./lesson-support.js";

const aborter = new AbortController();
const root = document.querySelector("main");
const $ = (selector) => root?.querySelector(selector) ?? null;
const balls = root ? [...root.querySelectorAll("[data-ease]")] : [];
let tweens = [];

function play() {
  tweens.forEach((item) => item.kill());
  tweens = [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = Number($("#timing-duration")?.value ?? 1.5);
  const repeat = Number($("#timing-repeat")?.value ?? 0);
  for (const ball of balls) {
    gsap.set(ball, { x: 0 });
    tweens.push(gsap.to(ball, {
      x: () => Math.max(0, (ball.parentElement?.clientWidth ?? 80) - 52),
      duration: reduced ? 0 : duration,
      delay: reduced ? 0 : Number($("#timing-delay")?.value ?? 0),
      repeat: reduced ? 0 : repeat,
      repeatDelay: reduced ? 0 : 0.25,
      yoyo: $("#timing-yoyo")?.checked ?? false,
      ease: ball.dataset.ease,
    }));
  }
}

$("#timing-play")?.addEventListener("click", play, { signal: aborter.signal });
play();
if (import.meta.hot) import.meta.hot.dispose(() => { aborter.abort(); tweens.forEach((t) => t.kill()); });
