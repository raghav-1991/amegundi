/**
 * Lightweight WOW.js replacement.
 * Elements with class "wow" + an animate.css class (e.g. "wow fadeInUp") stay hidden until they
 * scroll into view, then get the "animated" class. Supports data-wow-delay / -duration / -iteration / -offset.
 */
export function initWow(root = document) {
  let boxes = Array.from(root.querySelectorAll(".wow"));
  if (!boxes.length) return () => {};

  boxes.forEach((el) => {
    el.style.visibility = "hidden";
    el.style.animationName = "none";
  });

  const show = (el) => {
    const { wowDuration, wowDelay, wowIteration } = el.dataset;
    el.style.visibility = "visible";
    if (wowDuration) el.style.animationDuration = wowDuration;
    if (wowDelay) el.style.animationDelay = wowDelay;
    if (wowIteration) el.style.animationIterationCount = wowIteration;
    el.style.animationName = "";
    el.classList.add("animated");
  };

  const isVisible = (el) => {
    const offset = Number(el.dataset.wowOffset || 0);
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight - offset && rect.bottom >= 0;
  };

  let frame = null;
  const check = () => {
    frame = null;
    boxes = boxes.filter((el) => {
      if (!el.isConnected) return false;
      if (isVisible(el)) {
        show(el);
        return false;
      }
      return true;
    });
    if (!boxes.length) stop();
  };
  const onScroll = () => {
    if (frame === null) frame = requestAnimationFrame(check);
  };
  const stop = () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (frame !== null) cancelAnimationFrame(frame);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  return stop;
}
