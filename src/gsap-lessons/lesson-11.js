import { gsap } from "gsap";
import "./lesson-support.js";

const root = document.querySelector("[data-lesson='11']");
if (root) {
  const q = gsap.utils.selector(root);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let timeline;

  // Factories return timelines, so the parent owns orchestration while each part owns detail.
  const buildDevice = () => gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(q("[data-device]"), { y: 70, rotateX: -18, opacity: 0, duration: 0.9 })
    .from(q("[data-screen]"), { scale: 0.82, opacity: 0, duration: 0.55 }, "-=0.35");

  const buildCopy = () => gsap.timeline()
    .from(q("[data-kicker]"), { y: 14, opacity: 0, duration: 0.35 })
    .from(q("[data-headline] span"), { yPercent: 110, stagger: 0.09, duration: 0.65 }, "<0.08")
    .from(q("[data-copy]"), { y: 18, opacity: 0, duration: 0.4 }, "-=0.25");

  const buildFeatures = () => gsap.timeline()
    .from(q("[data-feature]"), { x: 24, opacity: 0, stagger: 0.12, duration: 0.45 })
    .from(q("[data-cta]"), { scale: 0.88, opacity: 0, duration: 0.35 }, "-=0.2");

  function buildLaunch() {
    const tl = gsap.timeline({
      paused: true,
      defaults: { duration: 0.6, ease: "power2.out" },
      onUpdate: syncControls,
      onComplete: () => setStatus("Launch choreography complete")
    });
    tl.addLabel("reveal")
      .add(buildDevice(), "reveal")
      .add(buildCopy(), "reveal+=0.18")
      .addLabel("details", ">-0.12")
      .add(buildFeatures(), "details")
      .call(() => setStatus("Product details online"), [], "details+=0.25")
      .to(q("[data-glow]"), { opacity: 0.7, scale: 1.1, duration: 0.8 }, "<")
      .addLabel("ready");
    return tl;
  }

  const progress = root.querySelector("[data-progress]");
  const speed = root.querySelector("[data-speed]");
  const output = root.querySelector("[data-progress-output]");
  const status = root.querySelector("[data-status]");
  const listeners = [];
  const on = (el, event, fn) => { if (el) { el.addEventListener(event, fn); listeners.push(() => el.removeEventListener(event, fn)); } };
  function setStatus(text) { if (status) status.textContent = text; }
  function syncControls() {
    const value = Math.round((timeline?.progress() || 0) * 100);
    if (progress && document.activeElement !== progress) progress.value = String(value);
    if (output) output.textContent = `${value}%`;
  }

  const context = gsap.context(() => {
    timeline = buildLaunch();
    if (reduced.matches) timeline.progress(1).pause();
    else timeline.play();
  }, root);

  on(root.querySelector("[data-action='play']"), "click", () => timeline?.play());
  on(root.querySelector("[data-action='pause']"), "click", () => timeline?.pause());
  on(root.querySelector("[data-action='reverse']"), "click", () => timeline?.reverse());
  on(root.querySelector("[data-action='restart']"), "click", () => timeline?.restart());
  on(progress, "input", (event) => timeline?.progress(Number(event.currentTarget.value) / 100).pause());
  on(speed, "change", (event) => { const value = Number(event.currentTarget.value); timeline?.timeScale(value); setStatus(`Playback speed ${value}×`); });

  const cleanup = () => { listeners.splice(0).forEach((remove) => remove()); context.revert(); timeline = null; };
  addEventListener("pagehide", cleanup, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
