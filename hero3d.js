(function () {
  const stage = document.querySelector("[data-gyro-stage]");
  if (!stage) return;
  const rig = stage.querySelector(".gyro-rig");
  const toggle = stage.querySelector("#gyro-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let raf = 0;

  function render() {
    currentX += (targetX - currentX) * 0.075;
    currentY += (targetY - currentY) * 0.075;
    rig.style.setProperty("--tilt-x", `${currentY * -9}deg`);
    rig.style.setProperty("--tilt-y", `${currentX * 12}deg`);
    rig.style.setProperty("--light-x", `${50 + currentX * 18}%`);
    rig.style.setProperty("--light-y", `${42 + currentY * 14}%`);
    raf = requestAnimationFrame(render);
  }

  stage.addEventListener("pointermove", (event) => {
    if (reduced.matches) return;
    const box = stage.getBoundingClientRect();
    targetX = ((event.clientX - box.left) / box.width - 0.5) * 2;
    targetY = ((event.clientY - box.top) / box.height - 0.5) * 2;
  });
  stage.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; });
  toggle.addEventListener("click", () => {
    const paused = stage.classList.toggle("inspection-paused");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Resume rotation" : "Pause rotation";
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (!reduced.matches) render();
  });
  if (!reduced.matches) render();
}());
