import { animate, motionValue } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const hero = document.querySelector(".hero");
const visual = document.querySelector(".hero-interface");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

if (hero && visual && finePointer.matches && !reduceMotion.matches) {
  const layers = [
    { element: visual.querySelector(".interface-back"), x: motionValue(0), y: motionValue(0), factor: -0.35, xVar: "--back-x", yVar: "--back-y" },
    { element: visual.querySelector(".interface-main"), x: motionValue(0), y: motionValue(0), factor: 1, xVar: "--main-x", yVar: "--main-y" },
    { element: visual.querySelector(".interface-float"), x: motionValue(0), y: motionValue(0), factor: 1.65, xVar: "--float-x", yVar: "--float-y" }
  ];
  const activeAnimations = new Map();

  layers.forEach(layer => {
    layer.x.on("change", value => layer.element.style.setProperty(layer.xVar, `${value.toFixed(2)}px`));
    layer.y.on("change", value => layer.element.style.setProperty(layer.yVar, `${value.toFixed(2)}px`));
  });

  function moveTo(layer, targetX, targetY) {
    activeAnimations.get(layer.element)?.forEach(animation => animation.stop());
    const animations = [
      animate(layer.x, targetX, { type: "spring", stiffness: 85, damping: 20, mass: 0.8 }),
      animate(layer.y, targetY, { type: "spring", stiffness: 85, damping: 20, mass: 0.8 })
    ];
    activeAnimations.set(layer.element, animations);
  }

  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
    const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
    layers.forEach(layer => moveTo(layer, nx * 24 * layer.factor, ny * 18 * layer.factor));
  });

  hero.addEventListener("pointerleave", () => {
    layers.forEach(layer => moveTo(layer, 0, 0));
  });
}
