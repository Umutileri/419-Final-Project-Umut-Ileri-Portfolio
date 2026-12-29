import { animate, motionValue } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const hero = document.querySelector(".hero");
const object = document.querySelector(".abstract-object");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

if (hero && object && finePointer.matches && !reduceMotion.matches) {
  const values = {
    x: motionValue(0), y: motionValue(0),
    rx: motionValue(0), ry: motionValue(0)
  };
  values.x.on("change", v => object.style.setProperty("--object-x", `${v.toFixed(2)}px`));
  values.y.on("change", v => object.style.setProperty("--object-y", `${v.toFixed(2)}px`));
  values.rx.on("change", v => object.style.setProperty("--object-rx", `${v.toFixed(2)}deg`));
  values.ry.on("change", v => object.style.setProperty("--object-ry", `${v.toFixed(2)}deg`));

  let running = [];
  function springTo(targets) {
    running.forEach(animation => animation.stop());
    running = Object.entries(targets).map(([key, target]) =>
      animate(values[key], target, { type: "spring", stiffness: 75, damping: 19, mass: 0.9 })
    );
  }

  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    springTo({ x: x * 18, y: y * 14, rx: -y * 11, ry: x * 15 });
  });
  hero.addEventListener("pointerleave", () => springTo({ x: 0, y: 0, rx: 0, ry: 0 }));
}
