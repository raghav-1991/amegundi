/**
 * Shared helpers for the Amegundi image downloader and the Vite dev middleware.
 * Images are stored flat in public/assets/images/amegundi/<file name>.
 */
import { readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import https from "node:https";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const OUT_DIR = join(ROOT, "public", "assets", "images", "amegundi");
export const ORIGIN = process.env.AMEGUNDI_ORIGIN || "https://www.amegundi.com";

/** file name -> original path on amegundi.com */
export function loadAssetMap() {
  const map = new Map();
  readFileSync(join(ROOT, "scripts", "amegundi-images.txt"), "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .forEach((p) => map.set(basename(p), p));
  return map;
}

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  Accept: "image/avif,image/webp,image/apng,image/*,video/*,application/pdf,*/*;q=0.8",
  Referer: "https://www.amegundi.com/",
};

/** Download a URL into a Buffer (uses fetch when available, https otherwise; follows redirects). */
export function downloadBuffer(url, redirects = 5) {
  if (typeof fetch === "function") {
    return fetch(url, { headers: HEADERS, redirect: "follow" }).then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { buffer: Buffer.from(await res.arrayBuffer()), type: res.headers.get("content-type") || "" };
    });
  }
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: HEADERS }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
          res.resume();
          resolve(downloadBuffer(new URL(res.headers.location, url).href, redirects - 1));
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error(`HTTP ${res.statusCode}`));
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve({ buffer: Buffer.concat(chunks), type: res.headers["content-type"] || "" }));
      })
      .on("error", reject);
  });
}

/** A real image/video/pdf – not an HTML error page. */
export const looksValid = ({ buffer, type }) => buffer.length > 0 && !/text\/html/i.test(type);

export const remoteUrl = (path) => ORIGIN + encodeURI(path);
