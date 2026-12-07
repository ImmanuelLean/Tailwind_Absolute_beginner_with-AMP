import { gsap } from "gsap";
import "./lesson-support.js";

const root = document.querySelector("[data-lesson='7']");

if (root) {
  const notice = root.querySelector("[data-notice]");
  const toggle = root.querySelector("[data-toggle]");
  const dismiss = root.querySelector("[data-dismiss]");
  const meter = root.querySelector("[data-meter]");
  const status = root.querySelector("[data-status]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = [];
  let appState = "closed";
  let animationState = "idle";

  const render = () => {
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(appState === "open"));
      toggle.textContent = appState === "open" ? "Close notification" : "Open notification";
    }
    if (notice) notice.hidden = false;
    if (status) status.textContent = `App: ${appState}; animation: ${animationState}`;
  };

  const tween = gsap.fromTo(notice, { autoAlpha: 0, y: -24 }, {
    autoAlpha: 1,
    y: 0,
    duration: reduceMotion.matches ? 0 : 0.55,
    paused: true,
    overwrite: "auto",
    onStart: () => { animationState = "opening"; render(); },
    onUpdate() { if (meter) meter.value = this.progress(); },
    onComplete: () => { animationState = "idle"; render(); dismiss?.focus(); },
    onReverseComplete: () => { animationState = "idle"; if (notice) notice.hidden = true; render(); toggle?.focus(); },
  });

  const open = () => {
    appState = "open";
    gsap.killTweensOf(notice, "x");
    render();
    tween.duration(reduceMotion.matches ? 0 : 0.55).play();
  };
  const close = () => {
    appState = "closed";
    animationState = "closing";
    render();
    tween.duration(reduceMotion.matches ? 0 : 0.55).reverse();
  };
  const toggleNotice = () => appState === "open" ? close() : open();
  const interrupt = () => {
    gsap.killTweensOf(notice, "x");
    gsap.to(notice, { x: 12, yoyo: true, repeat: 3, duration: reduceMotion.matches ? 0 : 0.06, overwrite: "auto" });
  };
  const on = (element, type, handler) => {
    if (!element) return;
    element.addEventListener(type, handler);
    listeners.push(() => element.removeEventListener(type, handler));
  };

  render();
  if (notice) notice.hidden = true;
  on(toggle, "click", toggleNotice);
  on(dismiss, "click", close);
  on(root.querySelector("[data-interrupt]"), "click", interrupt);
  on(reduceMotion, "change", () => tween.duration(reduceMotion.matches ? 0 : 0.55));

  if (import.meta.hot) import.meta.hot.dispose(() => {
    listeners.forEach((remove) => remove());
    tween.kill();
    gsap.killTweensOf(notice);
    gsap.set(notice, { clearProps: "all" });
  });
}
