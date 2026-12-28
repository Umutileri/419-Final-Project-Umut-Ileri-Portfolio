import { animate, motionValue } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const visual = document.querySelector(".hero-orbit");
const hero = document.querySelector(".hero");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

if (visual && hero && finePointer.matches && !reduceMotion.matches) {
  const x = motionValue(0);
  const y = motionValue(0);
  const rotation = motionValue(0);
  let xAnimation;
  let yAnimation;
  let rotationAnimation;

  x.on("change", value => visual.style.setProperty("--motion-x", `${value.toFixed(2)}px`));
  y.on("change", value => visual.style.setProperty("--motion-y", `${value.toFixed(2)}px`));
  rotation.on("change", value => visual.style.setProperty("--motion-rotate", `${value.toFixed(2)}deg`));

  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;

    xAnimation?.stop();
    yAnimation?.stop();
    rotationAnimation?.stop();

    xAnimation = animate(x, relativeX * 22, { type: "spring", stiffness: 90, damping: 22, mass: 0.8 });
    yAnimation = animate(y, relativeY * 16, { type: "spring", stiffness: 90, damping: 22, mass: 0.8 });
    rotationAnimation = animate(rotation, relativeX * 2.2, { type: "spring", stiffness: 80, damping: 24 });
  });

  hero.addEventListener("pointerleave", () => {
    xAnimation?.stop();
    yAnimation?.stop();
    rotationAnimation?.stop();
    xAnimation = animate(x, 0, { type: "spring", stiffness: 75, damping: 20 });
    yAnimation = animate(y, 0, { type: "spring", stiffness: 75, damping: 20 });
    rotationAnimation = animate(rotation, 0, { type: "spring", stiffness: 75, damping: 20 });
  });
}
