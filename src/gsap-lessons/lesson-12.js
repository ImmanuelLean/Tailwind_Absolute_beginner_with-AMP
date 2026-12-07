import { gsap } from "gsap";
import "./lesson-support.js";

const root = document.querySelector("[data-lesson='12']");
if (root) {
  const stage = root.querySelector("[data-stage]");
  const dot = root.querySelector("[data-follower]");
  const meter = root.querySelector("[data-meter]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cleanups = [];
  let xTo, yTo, setMeter, last = performance.now(), frames = 0, raf = 0;

  const context = gsap.context(() => {
    if (!stage || !dot) return;
    // quickTo reuses one tween per property; quickSetter is ideal for immediate writes.
    xTo = gsap.quickTo(dot, "x", { duration: 0.28, ease: "power3.out", overwrite: true });
    yTo = gsap.quickTo(dot, "y", { duration: 0.28, ease: "power3.out", overwrite: true });
    setMeter = meter ? gsap.quickSetter(meter, "scaleX") : null;
    gsap.set(dot, { xPercent: -50, yPercent: -50, transformOrigin: "50% 50%" });
  }, root);

  const move = (event) => {
    if (!stage || reduced.matches) return;
    // One read (the stage rect), then transform-only writes through cached setters.
    const rect = stage.getBoundingClientRect();
    xTo?.(event.clientX - rect.left);
    yTo?.(event.clientY - rect.top);
    setMeter?.(gsap.utils.clamp(0, 1, (event.clientX - rect.left) / rect.width));
  };
  const leave = () => { if (stage && dot) { xTo?.(stage.clientWidth / 2); yTo?.(stage.clientHeight / 2); } };
  if (stage) {
    stage.addEventListener("pointermove", move, { passive: true });
    stage.addEventListener("pointerleave", leave);
    cleanups.push(() => stage.removeEventListener("pointermove", move), () => stage.removeEventListener("pointerleave", leave));
  }

  const fpsOut = root.querySelector("[data-fps]");
  const tick = (now) => {
    frames++;
    if (now - last >= 500) {
      if (fpsOut) fpsOut.textContent = `${Math.round(frames * 1000 / (now - last))} fps (approx.)`;
      frames = 0; last = now;
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  const cleanup = () => { cancelAnimationFrame(raf); cleanups.forEach((fn) => fn()); context.revert(); xTo = yTo = setMeter = null; };
  addEventListener("pagehide", cleanup, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
