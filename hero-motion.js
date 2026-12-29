import { animate, motionValue } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const hero = document.querySelector(".hero");
const orbit = document.querySelector(".hero-orbit svg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

if (hero && orbit && finePointer.matches && !reduceMotion.matches) {
  const values = {
    x: motionValue(0),
    y: motionValue(0),
    rotate: motionValue(0)
  };
  values.x.on("change", value => orbit.style.setProperty("--orbit-x", `${value.toFixed(2)}px`));
  values.y.on("change", value => orbit.style.setProperty("--orbit-y", `${value.toFixed(2)}px`));
  values.rotate.on("change", value => orbit.style.setProperty("--orbit-rotate", `${value.toFixed(2)}deg`));

  let animations = [];
  function moveTo(targets) {
    animations.forEach(animation => animation.stop());
    animations = Object.entries(targets).map(([key, target]) =>
      animate(values[key], target, {
        type: "spring", stiffness: 115, damping: 19, mass: 0.6
      })
    );
  }

  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    moveTo({ x: x * 34, y: y * 24, rotate: x * 5 });
  });

  hero.addEventListener("pointerleave", () => moveTo({ x: 0, y: 0, rotate: 0 }));
}
