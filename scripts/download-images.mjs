#!/usr/bin/env node
/**
 * Downloads every image / media file used by the site from https://www.amegundi.com
 * into public/assets/images/amegundi/ (file names kept, folders flattened).
 *
 *   npm run download-images            # download missing files
 *   npm run download-images -- --force # re-download everything
 *   (runs automatically before `npm run dev` and `npm run build` with --soft)
 */
import { access, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { OUT_DIR, downloadBuffer, loadAssetMap, looksValid, remoteUrl } from "./amegundi-assets.mjs";

const force = process.argv.includes("--force");
const soft = process.argv.includes("--soft"); // never fail the dev/build command

const map = loadAssetMap();
await mkdir(OUT_DIR, { recursive: true });
const exists = (p) => access(p).then(() => true, () => false);

let ok = 0;
let skipped = 0;
const failed = [];

async function download(name, path) {
  const target = join(OUT_DIR, name);
  if (!force && (await exists(target))) {
    skipped += 1;
    return;
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await downloadBuffer(remoteUrl(path));
      if (!looksValid(res)) throw new Error("not an image");
      await writeFile(target, res.buffer);
      ok += 1;
      if (!soft) console.log(`✓ ${name}`);
      return;
    } catch (err) {
      if (attempt === 3) failed.push(`${path} (${err.message})`);
    }
  }
}

const queue = [...map.entries()];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const [name, path] = queue.shift();
      await download(name, path);
    }
  })
);

if (ok || failed.length || !soft) {
  console.log(`[amegundi images] downloaded ${ok}, already present ${skipped}, failed ${failed.length} → ${OUT_DIR}`);
}
if (failed.length) {
  console.log("[amegundi images] could not download:\n  " + failed.slice(0, 10).join("\n  ") + (failed.length > 10 ? "\n  …" : ""));
  console.log("[amegundi images] the site will load these from amegundi.com until they are downloaded.");
  if (!soft) process.exitCode = 1;
}
