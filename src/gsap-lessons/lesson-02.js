import { gsap } from "gsap";
import "./lesson-support.js";

const aborter = new AbortController();
const root = document.querySelector("main");
const $ = (selector) => root?.querySelector(selector) ?? null;
const card = $("#transform-card");
const controls = ["x", "y", "scale", "rotation", "origin", "visible"];
let tween;

function render() {
  if (!card) return;
  const value = (id) => $(`#${id}`)?.value;
  tween?.kill();
  tween = gsap.to(card, {
    x: Number(value("x")),
    y: Number(value("y")),
    scale: Number(value("scale")),
    rotation: Number(value("rotation")),
    transformOrigin: value("origin"),
    autoAlpha: $("#visible")?.checked ? 1 : 0,
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.35,
    overwrite: "auto",
  });
  $("#transform-readout")?.replaceChildren(document.createTextNode(
    `x ${value("x")}px · y ${value("y")}px · scale ${value("scale")} · rotation ${value("rotation")}°`
  ));
}

for (const id of controls) $(`#${id}`)?.addEventListener("input", render, { signal: aborter.signal });
$("#reset")?.addEventListener("click", () => {
  const defaults = { x: 0, y: 0, scale: 1, rotation: 0, origin: "50% 50%" };
  for (const [id, value] of Object.entries(defaults)) if ($(`#${id}`)) $(`#${id}`).value = value;
  if ($("#visible")) $("#visible").checked = true;
  render();
}, { signal: aborter.signal });
render();

if (import.meta.hot) import.meta.hot.dispose(() => { aborter.abort(); tween?.kill(); });
