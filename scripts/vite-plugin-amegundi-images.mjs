/**
 * Dev-server helper: if an Amegundi image is missing from public/assets/images/amegundi/,
 * download it from amegundi.com on first request, save it there, and serve it.
 */
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { OUT_DIR, downloadBuffer, loadAssetMap, looksValid, remoteUrl } from "./amegundi-assets.mjs";

const PREFIX = "/assets/images/amegundi/";
const TYPES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml", mp4: "video/mp4", pdf: "application/pdf", webp: "image/webp" };

export default function amegundiImages() {
  const map = loadAssetMap();
  const pending = new Map();

  return {
    name: "amegundi-images",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || "").split("?")[0];
        if (!url.startsWith(PREFIX)) return next();
        const name = decodeURIComponent(url.slice(PREFIX.length));
        const path = map.get(name);
        const target = join(OUT_DIR, name);
        if (!path || existsSync(target)) return next();

        try {
          if (!pending.has(name)) {
            pending.set(
              name,
              downloadBuffer(remoteUrl(path)).then(async (r) => {
                if (!looksValid(r)) throw new Error("not an image");
                await mkdir(OUT_DIR, { recursive: true });
                await writeFile(target, r.buffer);
                return r;
              })
            );
          }
          const { buffer } = await pending.get(name);
          res.setHeader("Content-Type", TYPES[name.split(".").pop().toLowerCase()] || "application/octet-stream");
          res.setHeader("Cache-Control", "no-cache");
          res.end(buffer);
        } catch (err) {
          server.config.logger.warn(`[amegundi images] ${name}: ${err.message}`);
          res.statusCode = 404;
          res.end();
        } finally {
          pending.delete(name);
        }
      });
    },
  };
}
