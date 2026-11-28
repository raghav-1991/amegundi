/**
 * Modern effects inspired by 21st.dev components, re-implemented without Tailwind so the
 * template's own CSS is untouched. Each effect only *adds* a decoration layer.
 *
 *  - Spotlight Card  ([data-spotlight])      cursor-following glow on cards
 *  - Shimmer Button  (.amg-shimmer)          light sweep across call-to-action buttons
 *  - Glowing border  (.amg-glow)             animated gradient border (booking form)
 */

function addLayer(el, className) {
  if (el.querySelector(`:scope > .${className}`)) return null;
  const layer = document.createElement("span");
  layer.className = className;
  layer.setAttribute("aria-hidden", "true");
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  el.appendChild(layer);
  return layer;
}

export function initSpotlight(root = document) {
  const cleanups = [];
  root.querySelectorAll("[data-spotlight]").forEach((el) => {
    const glow = addLayer(el, "amg-spotlight");
    if (!glow) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      glow.style.setProperty("--mx", `${e.clientX - r.left}px`);
      glow.style.setProperty("--my", `${e.clientY - r.top}px`);
      glow.style.opacity = "1";
    };
    const leave = () => {
      glow.style.opacity = "0";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      glow.remove();
    });
  });
  return () => cleanups.forEach((fn) => fn());
}

export function initShimmer(root = document) {
  const layers = [];
  root.querySelectorAll(".amg-shimmer").forEach((el) => {
    const layer = addLayer(el, "amg-shimmer-shine");
    if (layer) layers.push(layer);
  });
  root.querySelectorAll(".amg-glow").forEach((el) => {
    const layer = addLayer(el, "amg-glow-border");
    if (layer) layers.push(layer);
  });
  return () => layers.forEach((l) => l.remove());
}

export function initModernEffects() {
  const a = initSpotlight();
  const b = initShimmer();
  return () => {
    a();
    b();
  };
}
