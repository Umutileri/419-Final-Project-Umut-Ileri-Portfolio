import { animate, motionValue } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const hero = document.querySelector(".hero");
const object = document.querySelector(".abstract-object");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

if (hero && object && finePointer.matches && !reduceMotion.matches) {
  const values = {
    x: motionValue(0),
    y: motionValue(0),
    rx: motionValue(0),
    ry: motionValue(0)
  };

  values.x.on("change", value => object.style.setProperty("--object-x", `${value.toFixed(2)}px`));
  values.y.on("change", value => object.style.setProperty("--object-y", `${value.toFixed(2)}px`));
  values.rx.on("change", value => object.style.setProperty("--object-rx", `${value.toFixed(2)}deg`));
  values.ry.on("change", value => object.style.setProperty("--object-ry", `${value.toFixed(2)}deg`));

  let running = [];

  function springTo(targets) {
    running.forEach(animation => animation.stop());
    running = Object.entries(targets).map(([key, target]) =>
      animate(values[key], target, {
        type: "spring",
        stiffness: 125,
        damping: 20,
        mass: 0.55
      })
    );
  }

  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

    springTo({
      x: x * 38,
      y: y * 30,
      rx: -y * 22,
      ry: x * 28
    });
  });

  hero.addEventListener("pointerleave", () => {
    springTo({ x: 0, y: 0, rx: 0, ry: 0 });
  });
}
