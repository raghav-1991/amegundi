import list from "../../scripts/amegundi-images.txt?raw";
import { originalOf } from "@/data/site";

/**
 * Last-resort fallback: if a local Amegundi image (public/assets/images/amegundi/…) is missing,
 * load the same file from https://www.amegundi.com so the page never shows broken images.
 * Run `npm run download-images` to store them locally.
 */
const ORIGIN = "https://www.amegundi.com";
const PREFIX = "/assets/images/amegundi/";
const map = new Map(
  list
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((p) => [p.split("/").pop(), p])
);

/** Local original (PNG/JPG) for a converted .webp, or null. */
export function localOriginalFor(src) {
  const path = (src || "").split("?")[0];
  const i = path.indexOf(PREFIX);
  if (i === -1 || !path.endsWith(".webp")) return null;
  const orig = originalOf(decodeURIComponent(path.slice(i + PREFIX.length)));
  return orig ? PREFIX + orig : null;
}

export function remoteFor(src) {
  const path = (src || "").split("?")[0];
  const i = path.indexOf(PREFIX);
  if (i === -1) return null;
  let name = decodeURIComponent(path.slice(i + PREFIX.length));
  if (name.endsWith(".webp")) name = originalOf(name) || name;
  const original = map.get(name);
  return original ? ORIGIN + original : null;
}

export function installImageFallback() {
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement) || el.dataset.amgFallback === "remote") return;
      // 1st miss on a .webp: try the local PNG/JPG it was made from; then the original on amegundi.com
      if (!el.dataset.amgFallback) {
        const local = localOriginalFor(el.getAttribute("src"));
        if (local) {
          el.dataset.amgFallback = "local";
          el.src = local;
          return;
        }
      }
      const remote = remoteFor(el.getAttribute("src"));
      if (!remote) return;
      el.dataset.amgFallback = "remote";
      el.src = remote;
    },
    true
  );
}
