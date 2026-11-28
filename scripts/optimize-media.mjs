/**
 * One-off / re-runnable media optimiser for public/assets/images/amegundi/.
 *
 *   npm run optimize-media            (images + video)
 *   npm run optimize-media -- --images
 *   npm run optimize-media -- --video
 *
 * Images: every .png/.jpg/.jpeg gets a .webp sibling (max 1600px wide, quality 76; transparency kept),
 *   plus name-480.webp / name-960.webp for srcset when the image is wider than that (listed in
 *   src/data/webp-sizes.json; srcSet() in src/data/site.js builds the attribute).
 *   The originals stay in place. src/data/webp-manifest.json lists what was converted; img() in
 *   src/data/site.js serves the .webp for any name in that list, and the original otherwise.
 * Video: banner-video-final.mp4 →
 *   banner-video-540.mp4  hero background on wider screens (no audio – the background is muted)
 *   banner-video-360.mp4  hero background on phones (no audio)
 *   banner-video-play.mp4 the "watch the video" popup (720p, with audio)
 *   banner-video-poster.webp  first frame, shown instantly and when the video is skipped
 * Files that are already newer than their source are skipped, so re-running is cheap.
 */
import { readdir, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { spawn } from "node:child_process";
import sharp from "sharp";
import ffmpeg from "@ffmpeg-installer/ffmpeg";

const DIR = "public/assets/images/amegundi";
const MANIFEST = "src/data/webp-manifest.json";
const SIZES_MANIFEST = "src/data/webp-sizes.json";
const STEPS = [480, 960]; // smaller copies for srcset, made only when the image is wider than the step
const SKIP = /^cropped-Favicon/i; // favicons stay PNG
const MAX_W = 1600;
const args = new Set(process.argv.slice(2));
const doImages = !args.has("--video");
const doVideo = !args.has("--images");

const newer = async (out, src) => existsSync(out) && (await stat(out)).mtimeMs >= (await stat(src)).mtimeMs;
const mb = (n) => (n / 1024 / 1024).toFixed(1) + " MB";

async function images() {
  const files = (await readdir(DIR)).filter((f) => /\.(png|jpe?g)$/i.test(f) && !SKIP.test(f));
  const manifest = {};
  const sizes = {};
  let before = 0;
  let after = 0;
  let i = 0;
  const work = async (f) => {
    const src = join(DIR, f);
    const out = join(DIR, basename(f, extname(f)) + ".webp");
    try {
      if (!(await newer(out, src))) {
        const meta = await sharp(src).metadata();
        await sharp(src)
          .resize({ width: MAX_W, withoutEnlargement: true })
          .webp({ quality: 76, alphaQuality: 90, effort: 5 })
          .toFile(out);
        if (meta.width > MAX_W) process.stdout.write("");
      }
      const [a, b] = [(await stat(src)).size, (await stat(out)).size];
      // keep the webp only when it is actually smaller (tiny PNG icons can grow)
      if (b < a) {
        manifest[f] = basename(out);
        before += a;
        after += b;
        const { width } = await sharp(out).metadata();
        const made = [];
        for (const w of STEPS) {
          if (width <= w * 1.15) continue;
          const v = join(DIR, `${basename(f, extname(f))}-${w}.webp`);
          if (!(await newer(v, src))) await sharp(src).resize({ width: w }).webp({ quality: 74, alphaQuality: 90, effort: 5 }).toFile(v);
          made.push(w);
        }
        if (made.length) sizes[basename(out)] = { widths: made, full: width };
      }
    } catch (e) {
      console.warn("  skipped", f, "-", e.message);
    }
    if (++i % 25 === 0) console.log(`  ${i}/${files.length} images`);
  };
  const queue = [...files];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await work(queue.shift()); }));
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
  const sortedSizes = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(SIZES_MANIFEST, JSON.stringify(sortedSizes, null, 2) + "\n");
  console.log(`images: ${Object.keys(sorted).length} converted, ${mb(before)} → ${mb(after)} (${Math.round((1 - after / before) * 100)}% smaller)`);
}

function run(argv) {
  return new Promise((resolve, reject) => {
    const p = spawn(ffmpeg.path, ["-hide_banner", "-loglevel", "error", "-y", ...argv], { stdio: "inherit" });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error("ffmpeg exited " + code))));
  });
}

async function video() {
  const src = join(DIR, "banner-video-final.mp4");
  if (!existsSync(src)) return console.log("video: banner-video-final.mp4 not found, skipped");
  const jobs = [
    // the background sits under a dark overlay and plays muted, so it can be much lighter than the popup
    ["banner-video-540.mp4", ["-vf", "scale=-2:540", "-c:v", "libx264", "-preset", "medium", "-crf", "32", "-an"]],
    ["banner-video-360.mp4", ["-vf", "scale=-2:360", "-c:v", "libx264", "-preset", "medium", "-crf", "32", "-an"]],
    ["banner-video-play.mp4", ["-vf", "scale=-2:720", "-c:v", "libx264", "-preset", "medium", "-crf", "29", "-c:a", "aac", "-b:a", "96k"]],
  ];
  for (const [name, opts] of jobs) {
    const out = join(DIR, name);
    if (await newer(out, src)) continue;
    console.log("  encoding", name, "…");
    await run(["-i", src, ...opts, "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
  }
  const poster = join(DIR, "banner-video-poster.webp");
  if (!(await newer(poster, src))) {
    const tmp = join(DIR, "banner-video-poster.tmp.png");
    await run(["-ss", "1", "-i", src, "-frames:v", "1", tmp]);
    await sharp(tmp).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 70 }).toFile(poster);
    const { unlink } = await import("node:fs/promises");
    await unlink(tmp);
  }
  for (const f of ["banner-video-final.mp4", "banner-video-540.mp4", "banner-video-360.mp4", "banner-video-play.mp4", "banner-video-poster.webp"]) {
    const p = join(DIR, f);
    if (existsSync(p)) console.log(`  ${f.padEnd(26)} ${mb((await stat(p)).size)}`);
  }
}

if (doImages) await images();
if (doVideo) await video();
