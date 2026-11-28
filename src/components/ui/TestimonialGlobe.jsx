import { memo, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import createGlobe from "cobe";

/*
 * Testimonial Globe: reviews pinned on a spinning cobe globe; the featured review's card is joined to
 * its pin by a leader line. Autoplay turns each pin to the front in turn.
 *
 * Ported from testimonial-globe.tsx for this project (React + Vite, no Tailwind / TypeScript):
 *  - behaviour, maths and props are unchanged
 *  - every Tailwind utility is replaced by a scoped "tg-" class in the CSS below
 *  - the shadcn tokens the component reads (--background, --foreground, --card, --muted, --border,
 *    --chart-1 … --chart-5, …) are defined on .tg-root in the site's dark green palette
 *
 * items: [{ id, quote, name, role?, company?, city, country?, lat, lng, image, rating?, tone? }]
 */

const GLOBE_RADIUS = 0.8; // cobe draws the sphere at 0.8 of the half-canvas
const THETA = 0.3; // tilt toward the viewer, in radians
const PIN_ALTITUDE = 0.05; // pins float just above the map
const DRAG_FRICTION = 0.92; // per 60 Hz frame
const RELEASE_GRACE_MS = 80;
const TEXTURE_RETRY_MS = [150, 600, 1500];
const TURN_MS = 1200; // a featured pin reaches the front in this time
const SWAP_MS = 220;
const HOLD_MS = 7000; // a clicked pin keeps the globe paused this long
const DRAG_SLOP = 6;
const SWIPE_MIN = 40;
const WIDE_MIN = 620;
const FRONT_MARGIN = 0.06;
const MAX_CONTENT = 1200;

const DEFAULT_LABELS = {
  previous: "Previous review",
  next: "Next review",
  pin: "Show the review from",
};

const CSS = `
.tg-root{
  --background:#122327;--foreground:#ffffff;--card:#1a2f34;--card-foreground:#ffffff;
  --muted:#24393e;--muted-foreground:#a9b8bb;--border:rgba(255,255,255,.12);--ring:#7fd37f;
  --chart-1:#339934;--chart-2:#7fd37f;--chart-3:#2fb5a3;--chart-4:#f5b301;--chart-5:#c9e8c0;
  position:relative;isolation:isolate;width:100%;overflow:hidden;background:var(--background);color:var(--foreground);
  font-family:var(--text-font,Inter,system-ui,sans-serif);
}
.tg-root *,.tg-root *:before,.tg-root *:after{box-sizing:border-box}
.tg-root p,.tg-root h2,.tg-root dl,.tg-root dd,.tg-root figure,.tg-root blockquote{margin:0}
.tg-root button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.tg-bgglow{pointer-events:none;position:absolute;inset:0;z-index:-1}
.tg-stage{position:relative;margin:0 auto;width:100%}
.tg-stage--wide{display:grid;align-items:center;row-gap:24px;padding-block:40px}
.tg-stage--stacked{display:flex;flex-direction:column;align-items:center;gap:16px;padding-block:20px}

.tg-header{display:flex;min-width:0;flex-direction:column}
.tg-header--wide{grid-column-start:2;grid-row-start:1;align-items:flex-start;align-self:end;text-align:left}
.tg-header--stacked{width:100%;align-items:center;text-align:center}
.tg-eyebrow{font-size:12px;line-height:16px;font-weight:500;text-transform:uppercase;letter-spacing:.18em;color:var(--muted-foreground)}
.tg-heading{margin-top:8px;text-wrap:balance;font-family:var(--title-font,inherit);font-weight:400;letter-spacing:.5px;color:var(--foreground)}
.tg-h-xl{font-size:48px;line-height:1.05}.tg-h-lg{font-size:38px;line-height:1.1}.tg-h-md{font-size:34px;line-height:1.1}.tg-h-sm{font-size:30px;line-height:1.1}
.tg-caption{margin-top:12px;max-width:65ch;text-wrap:pretty;font-size:14px;line-height:20px;color:var(--muted-foreground)}
.tg-meta{display:flex;flex-wrap:wrap;align-items:center;column-gap:20px;row-gap:8px}
.tg-meta--wide{margin-top:20px;justify-content:flex-start}
.tg-meta--stacked{margin-top:12px;justify-content:center}
.tg-stats{display:flex;flex-wrap:wrap;align-items:center;column-gap:12px;row-gap:4px;font-size:14px;line-height:20px;color:var(--muted-foreground)}
.tg-stat{display:flex;align-items:baseline;gap:4px}
.tg-stat-label{order:2}
.tg-stat-value{order:1;font-weight:600;font-variant-numeric:tabular-nums;color:var(--foreground)}
.tg-stat-value--star{display:inline-flex;align-items:center;gap:4px}
.tg-star-avg{width:14px;height:14px;align-self:center;color:var(--chart-4)}
.tg-divider{height:12px;width:1px;background:var(--border)}

.tg-globe{position:relative;flex-shrink:0;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.tg-globe--wide{grid-column-start:1;grid-row:1 / span 2;align-self:center}
.tg-stars{pointer-events:none;position:absolute;inset:0}
.tg-stars--light{opacity:.25}
.tg-star-dot{position:absolute;border-radius:999px;background:color-mix(in srgb,var(--foreground) 50%,transparent);animation:tg-pulse 2s cubic-bezier(.4,0,.6,1) infinite}
.tg-fallback{pointer-events:none;position:absolute;inset:10%;overflow:hidden;border-radius:999px;border:1px solid var(--border)}
.tg-fallback-svg{width:100%;height:100%;color:color-mix(in srgb,var(--foreground) 15%,transparent)}
.tg-canvas{position:absolute;inset:0;cursor:grab;opacity:0;transition:opacity .15s}
.tg-canvas.is-ready{opacity:1}
.tg-canvas:active{cursor:grabbing}
.tg-pins{pointer-events:none;position:absolute;inset:0}

.tg-pin{position:absolute;left:0;top:0;border-radius:999px;opacity:0;outline:none;will-change:transform}
.tg-ping{pointer-events:none;position:absolute;inset:0;border-radius:999px;border:2px solid var(--tone);opacity:.25;animation:tg-ping 3s cubic-bezier(0,0,.2,1) infinite}
.tg-ping.is-strong{opacity:.8}
.tg-pin-face{position:relative;display:block;width:100%;height:100%;overflow:hidden;border-radius:999px;background:var(--muted);
  box-shadow:0 0 0 2px var(--background),0 0 0 4px var(--tone),0 4px 6px -1px rgba(0,0,0,.25),0 2px 4px -2px rgba(0,0,0,.25);
  transition:scale .2s ease-out,box-shadow .2s ease-out}
.tg-pin-face.is-featured{scale:1.35;box-shadow:0 0 0 2px var(--background),0 0 0 5px var(--tone),0 4px 6px -1px rgba(0,0,0,.25),0 2px 4px -2px rgba(0,0,0,.25)}
.tg-pin:focus-visible .tg-pin-face{outline:2px solid var(--foreground);outline-offset:5px}
.tg-portrait{display:block;width:100%;height:100%;object-fit:cover;max-width:none}
.tg-portrait-fallback{display:grid;place-items:center;width:100%;height:100%;background:var(--muted);color:var(--muted-foreground)}
.tg-portrait-fallback svg{width:60%;height:60%}

.tg-cardwrap{position:relative;width:100%;min-width:0}
.tg-cardwrap--wide{grid-column-start:2;grid-row-start:2;align-self:start}
.tg-cardwrap--stacked{max-width:28rem}
.tg-cardshadow{pointer-events:none;position:absolute;left:32px;right:32px;bottom:-16px;z-index:-1;height:40px;border-radius:100%;background:#000;opacity:.7;filter:blur(40px)}
.tg-region{display:grid;touch-action:pan-y}
.tg-card{position:relative;grid-column-start:1;grid-row-start:1;display:flex;min-width:0;flex-direction:column;overflow:hidden;border-radius:16px;border:1px solid var(--border);background:var(--card);color:var(--card-foreground);padding:14px 16px}
.tg-card--roomy{padding:24px}
.tg-card.is-sizer{visibility:hidden}
.tg-card.is-leaving{pointer-events:none}
.tg-card-top{position:relative;display:flex;align-items:center;gap:12px;height:24px;padding-right:112px}
.tg-card--roomy .tg-card-top{height:28px;padding-right:128px}
.tg-quote-mark{flex-shrink:0;width:24px;height:24px;color:color-mix(in srgb,var(--foreground) 20%,transparent)}
.tg-card--roomy .tg-quote-mark{width:28px;height:28px}
.tg-rating{display:flex;align-items:center;gap:2px}
.tg-rstar{width:14px;height:14px;color:color-mix(in srgb,var(--muted-foreground) 30%,transparent)}
.tg-rstar.is-on{color:var(--chart-4)}
.tg-quote{position:relative;margin-top:8px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;text-wrap:pretty;color:var(--foreground);font-size:15px;line-height:22px}
.tg-quote p{font-size:inherit;line-height:inherit;color:inherit}
.tg-card--roomy .tg-quote{margin-top:12px;font-size:17px;line-height:28px}
.tg-cap{position:relative;margin-top:auto;display:flex;align-items:center;gap:12px;padding-top:12px}
.tg-card--roomy .tg-cap{padding-top:20px}
.tg-avatar{position:relative;display:block;flex-shrink:0;overflow:hidden;border-radius:999px;background:var(--muted);width:36px;height:36px;box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--tone)}
.tg-card--roomy .tg-avatar{width:44px;height:44px}
.tg-who{min-width:0;flex:1 1 0%}
.tg-name{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:20px;font-weight:600}
.tg-meta-line{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:16px;color:var(--muted-foreground)}
.tg-place{flex-shrink:0;text-align:right;font-size:12px;line-height:1.25;color:var(--muted-foreground)}
.tg-place > span{display:block}
.tg-country{margin-top:2px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:.05em}

.tg-nav{position:absolute;z-index:10;display:flex;align-items:center;gap:2px;right:12px;top:10px}
.tg-nav--roomy{right:16px;top:20px}
.tg-navbtn{display:grid;width:28px;height:28px;place-items:center;border-radius:999px;color:var(--muted-foreground);transition:color .15s,background-color .15s}
.tg-navbtn:hover{background:var(--muted);color:var(--foreground)}
.tg-navbtn:focus-visible{outline:2px solid var(--ring);outline-offset:2px}
.tg-icon16{width:16px;height:16px}
.tg-navcount{min-width:48px;text-align:center;font-size:12px;line-height:16px;font-variant-numeric:tabular-nums;color:var(--muted-foreground)}

.tg-leader{pointer-events:none;position:absolute;left:0;top:0;z-index:95;width:1px;height:1px;overflow:visible;color:var(--foreground)}
.tg-leader-g{opacity:0;transition:opacity .2s}
.tg-dot-start{fill:color-mix(in srgb,var(--foreground) 60%,transparent)}
.tg-dot-end{fill:var(--background);stroke:color-mix(in srgb,var(--foreground) 50%,transparent)}

@keyframes tg-ping{75%,100%{transform:scale(2);opacity:0}}
@keyframes tg-pulse{50%{opacity:.5}}
@media (prefers-reduced-motion:reduce){
  .tg-star-dot{animation:none}.tg-ping{display:none}
  .tg-pin-face,.tg-canvas,.tg-leader-g{transition:none}
}
`;

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (t) => t * t * (3 - 2 * t);

function toneOf(item, index) {
  return item.tone ?? (index % 5) + 1;
}
const toneVar = (tone) => ({ "--tone": `var(--chart-${tone})` });

function toCartesian(lat, lng) {
  const la = (lat * Math.PI) / 180;
  const lo = (lng * Math.PI) / 180 - Math.PI;
  const c = Math.cos(la);
  return [-c * Math.cos(lo), Math.sin(la), c * Math.sin(lo)];
}

// Same rotation cobe applies on the GPU, so the HTML pins stay glued to the map.
function project([x, y, z], phi, theta, altitude) {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const radius = GLOBE_RADIUS * (1 + altitude);
  const sx = (cp * x + sp * z) * radius;
  const sy = (sp * st * x + ct * y - cp * st * z) * radius;
  const depth = -sp * ct * x + st * y + cp * ct * z;
  return { x: (sx + 1) / 2, y: (1 - sy) / 2, depth, rim: Math.hypot(sx, sy) - GLOBE_RADIUS };
}

/** The rotation that turns a longitude to face the viewer. */
function facingPhi(lng) {
  return (3 * Math.PI) / 2 - (lng * Math.PI) / 180;
}

/** The copy of `angle` (mod 2π) closest to `from`, so every turn takes the short way round. */
function nearestTurn(from, angle) {
  const tau = Math.PI * 2;
  return angle + tau * Math.round((from - angle) / tau);
}

// Pins thin out toward the horizon and vanish once the sphere hides them.
function pinOpacity(depth, rim) {
  if (depth >= 0) return 0.45 + 0.55 * smooth(clamp01(depth / 0.3));
  const exposed = Math.max(clamp01(rim / 0.04), clamp01(1 + depth * 8));
  return 0.45 * exposed * clamp01(1 + depth * 3);
}

// …and shrink as they roll away, so the face of the globe reads as near and the rim as far.
function pinScale(depth) {
  return 0.62 + 0.38 * smooth(clamp01((depth + 0.2) / 0.7));
}

// Exponential ease-out over a fixed time: a quick start, then a long settle onto the target.
function easeOutExpo(t) {
  return t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10));
}

let colorCanvas = null;

// First candidate that resolves wins; an undefined custom property makes the
// probe inherit the holder's transparent color instead of borrowing the text color.
// Any CSS color (oklch, var(--x), …) → 0..1 RGB via a 1×1 canvas.
function resolveColor(scope, candidates) {
  const holder = document.createElement("span");
  holder.style.cssText = "display:none;color:transparent";
  const probe = document.createElement("span");
  holder.appendChild(probe);
  scope.appendChild(holder);
  const unresolved = getComputedStyle(holder).color;
  let computed = null;
  for (const candidate of candidates) {
    probe.style.color = "";
    probe.style.color = candidate;
    const value = probe.style.color ? getComputedStyle(probe).color : unresolved;
    if (value !== unresolved) {
      computed = value;
      break;
    }
  }
  holder.remove();
  if (!computed) return null;
  colorCanvas ??= document.createElement("canvas");
  colorCanvas.width = colorCanvas.height = 1;
  const ctx = colorCanvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return a === 0 ? null : [r / 255, g / 255, b / 255];
}

const themeToken = (name) => [`var(--${name})`, `var(--color-${name})`];

function mix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function luminance([r, g, b]) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Re-reads colors whenever the page could have switched themes: class,
// inline style or data-theme on <html>/<body>, or the OS color scheme.
function useThemeTick() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    const observer = new MutationObserver(bump);
    for (const el of [document.documentElement, document.body]) {
      observer.observe(el, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-mode"] });
    }
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", bump);
    return () => {
      observer.disconnect();
      scheme.removeEventListener("change", bump);
    };
  }, []);
  return tick;
}

function useDevicePixelRatio() {
  const [dpr, setDpr] = useState(() => (typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, 2)));
  useEffect(() => {
    let query = null;
    const watch = () => {
      query?.removeEventListener("change", watch);
      setDpr(Math.min(window.devicePixelRatio || 1, 2));
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      query.addEventListener("change", watch);
    };
    watch();
    return () => query?.removeEventListener("change", watch);
  }, []);
  return dpr;
}

function seededStars(count) {
  let seed = 11;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const stars = [];
  while (stars.length < count) {
    const x = 0.02 + rand() * 0.96;
    const y = 0.02 + rand() * 0.96;
    if (Math.hypot(x - 0.5, y - 0.5) < 0.44) continue; // keep the sphere clear
    stars.push({ id: stars.length, left: x * 100, top: y * 100, size: rand() < 0.75 ? 1 : 2, delay: rand() * 4, duration: 2.5 + rand() * 3 });
  }
  return stars;
}

const STARS = seededStars(36);

const STAR_POINTS = Array.from({ length: 10 }, (_, k) => {
  const r = k % 2 ? 4.1 : 9.4;
  const a = (k * Math.PI) / 5 - Math.PI / 2;
  return `${(10 + r * Math.cos(a)).toFixed(2)},${(10.6 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

function StarIcon({ className }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <polygon points={STAR_POINTS} fill="currentColor" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function QuoteMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M9.6 5.5C6.4 6.5 4.4 9.3 4.4 12.9v5.6h6.2v-6.2H7.7c.2-2 1.4-3.6 3.2-4.3L9.6 5.5Zm9.4 0c-3.2 1-5.2 3.8-5.2 7.4v5.6H20v-6.2h-2.9c.2-2 1.4-3.6 3.2-4.3L19 5.5Z" />
    </svg>
  );
}

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="tg-icon16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === "left" ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"} />
    </svg>
  );
}

function Portrait({ src }) {
  const [failed, setFailed] = useState(false);
  const [shownSrc, setShownSrc] = useState(src);
  if (shownSrc !== src) {
    setShownSrc(src);
    setFailed(false);
  }
  if (failed) {
    return (
      <span className="tg-portrait-fallback">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <circle cx="12" cy="8.5" r="4" />
          <path d="M4.5 21c.8-4.1 3.8-6.4 7.5-6.4s6.7 2.3 7.5 6.4Z" />
        </svg>
      </span>
    );
  }
  return <img src={src} alt="" draggable={false} decoding="async" className="tg-portrait" onError={() => setFailed(true)} />;
}

// Memoised: the invisible sizer cards keep their props, so a hover re-renders only the visible cards.
const QuoteCard = memo(function QuoteCard({ item, index, tone, roomy, mode, ref }) {
  const rating = item.rating === undefined ? null : Math.max(0, Math.min(5, Math.round(item.rating)));
  const hidden = mode !== "current";
  const meta = [item.role, item.company].filter(Boolean).join(", ");
  return (
    <figure
      ref={ref}
      data-quote-card={mode === "current" ? "" : undefined}
      data-quote-leaving={mode === "leaving" ? "" : undefined}
      data-index={mode === "current" ? index : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cx("tg-card", roomy && "tg-card--roomy", mode === "sizer" && "is-sizer", mode === "leaving" && "is-leaving")}
    >
      <div className="tg-card-top">
        <QuoteMark className="tg-quote-mark" />
        {rating !== null && (
          <span role="img" aria-label={`Rated ${rating} out of 5`} className="tg-rating">
            {[0, 1, 2, 3, 4].map((k) => (
              <StarIcon key={k} className={cx("tg-rstar", k < rating && "is-on")} />
            ))}
          </span>
        )}
      </div>
      <blockquote className="tg-quote">
        <p>{item.quote}</p>
      </blockquote>
      <figcaption className="tg-cap">
        <span className="tg-avatar" style={toneVar(tone)}>
          {mode !== "sizer" && <Portrait src={item.image} />}
        </span>
        <span className="tg-who">
          <span className="tg-name">{item.name}</span>
          {meta && <span className="tg-meta-line">{meta}</span>}
        </span>
        <span className="tg-place">
          <span>{item.city}</span>
          {item.country && <span className="tg-country">{item.country}</span>}
        </span>
      </figcaption>
    </figure>
  );
});

// Memoised: a hover or a swap re-renders only the pins whose state changed (the old and the new featured one).
// Position, opacity and depth are written by the animation loop, never through React.
const Pin = memo(function Pin({ item, index, tone, size, label, featured, approaching, pressed, tabbable, register, onEnter, onLeave, onPress, onKey, onFocusPin }) {
  return (
    <button
      ref={(el) => register(index, el)}
      type="button"
      data-pin={index}
      data-featured={featured ? "" : undefined}
      data-target={approaching ? "" : undefined}
      tabIndex={tabbable ? 0 : -1}
      aria-label={label}
      aria-current={featured ? "true" : undefined}
      aria-pressed={pressed}
      className="tg-pin"
      style={{ width: size, height: size, ...toneVar(tone) }}
      onPointerEnter={(event) => onEnter(index, event)}
      onPointerLeave={(event) => onLeave(index, event)}
      onClick={() => onPress(index)}
      onKeyDown={(event) => onKey(index, event)}
      onFocus={(event) => onFocusPin(index, event.currentTarget)}
    >
      <span aria-hidden="true" data-ping className={cx("tg-ping", (featured || approaching) && "is-strong")} style={{ animationDelay: `${(index % 5) * 0.6}s` }} />
      <span data-pin-face className={cx("tg-pin-face", featured && "is-featured")}>
        <Portrait src={item.image} />
      </span>
    </button>
  );
});

export function TestimonialGlobe({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoRotate = true,
  rotationSpeed = 0.12,
  autoplay = false,
  interval = 3500,
  active,
  onActiveChange,
  size = 440,
  labels,
  ref,
  className,
  onFocus,
  onBlur,
  ...rest
}) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const count = items.length;
  const headingId = useId();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const globeBoxRef = useRef(null);
  const canvasHostRef = useRef(null);
  const pinRefs = useRef([]);
  const regionRef = useRef(null);
  const cardRef = useRef(null);
  const leavingRef = useRef(null);
  const leaderRef = useRef(null);
  const lineRef = useRef(null);
  const startDotRef = useRef(null);
  const endDotRef = useRef(null);
  const globeRef = useRef(null);
  const kickRef = useRef(() => {});
  const swipeRef = useRef(null);
  const writtenRef = useRef([]);

  const [width, setWidth] = useState(0);
  const [glState, setGlState] = useState("pending");
  const [glVersion, setGlVersion] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [internal, setInternal] = useState(count > 0 ? 0 : null);
  const [pinned, setPinned] = useState(false);
  const [hoverPin, setHoverPin] = useState(null);
  const [cardHover, setCardHover] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [target, setTarget] = useState(null);
  const [isDark, setIsDark] = useState(true);
  const themeTick = useThemeTick();
  const dpr = useDevicePixelRatio();

  const controlled = active !== undefined;
  const requested = controlled ? active : internal;
  const featured = requested !== null && requested >= 0 && requested < count ? Math.floor(requested) : null;

  const pad = width >= 1024 ? 48 : width >= 620 ? 28 : width >= 420 ? 20 : 16;
  const inner = Math.max(0, Math.min(width, MAX_CONTENT) - pad * 2);
  const wide = inner >= WIDE_MIN;
  const diameter = Math.max(0, Math.round(width === 0 ? Math.min(size, 300) : wide ? Math.min(size, inner * 0.48) : Math.min(size, 300, inner * 0.72)));
  const pinSize = diameter >= 380 ? 44 : diameter >= 300 ? 38 : 34;
  const columnGap = width >= 1024 ? 72 : 36;
  const roomy = wide && Math.min(inner - diameter - columnGap, 544) >= 420;
  const ready = glState !== "pending";
  const running = autoplay && !reduced && count > 1 && !pinned && hoverPin === null && !cardHover && !keyboard && !interacting && visible;

  // Mutable state the animation loop reads every frame without re-rendering.
  const live = useRef({
    phi: 0,
    theta: THETA,
    velocity: 0,
    dragging: false,
    interacting: false,
    pressed: false,
    moved: false,
    pointerId: -1,
    pressX: 0,
    pressY: 0,
    lastX: 0,
    lastMoveAt: 0,
    moveGap: 0,
    turn: null,
    vectors: [],
    longitudes: [],
    depths: [],
    size: diameter,
    pin: pinSize,
    wide,
    featured: null,
    /** Last index this component asked for, so a host-driven change of `active` can be told apart. */
    requested: null,
    front: -1,
    spin: false,
    follow: false,
    speed: rotationSpeed,
    reduced: false,
    onScreen: true,
    started: false,
    globeX: 0,
    globeY: 0,
    anchorX: 0,
    anchorY: 0,
    anchored: false,
    leaderShown: false,
    growStart: 0,
    growing: false,
    controlled,
    pinnedNow: false,
    onChange: onActiveChange,
  });
  const handlers = useRef({
    arrive: () => {},
    front: () => {},
    settle: () => {},
  });

  const setRoot = useCallback(
    (el) => {
      rootRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );

  const kick = () => kickRef.current();

  // Ask for a new featured review. Uncontrolled, it applies at once; controlled, the host decides.
  const select = useCallback((index) => {
    const s = live.current;
    if (index === s.featured) return;
    s.requested = index;
    if (!s.controlled) {
      s.featured = index;
      s.growStart = performance.now();
      setInternal(index);
    }
    s.onChange?.(index);
  }, []);

  // Turn the globe until a pin faces the viewer; autoplay features it on arrival.
  const turnTo = useCallback((index, commit) => {
    const s = live.current;
    const lng = s.longitudes[index];
    if (lng === undefined) return;
    if (s.turn && s.turn.index === index && s.turn.commit === commit) return;
    const to = nearestTurn(s.phi, facingPhi(lng));
    s.velocity = 0;
    if (s.reduced) {
      s.phi = to;
      s.turn = null;
      if (commit) handlers.current.arrive(index);
    } else {
      s.turn = { from: s.phi, to, start: performance.now(), index, commit };
    }
    kickRef.current();
  }, []);

  const go = useCallback(
    (index) => {
      select(index);
      turnTo(index, false);
    },
    [select, turnTo],
  );

  // Keep the loop's copy of props and state current.
  useLayoutEffect(() => {
    const s = live.current;
    if (s.vectors.length !== items.length) {
      s.front = -1;
      s.depths.length = items.length;
    }
    s.vectors = items.map((item) => toCartesian(item.lat, item.lng));
    s.longitudes = items.map((item) => item.lng);
    if (!s.started && diameter > 0) {
      s.started = true;
      const first = featured === null ? undefined : items[featured];
      if (first) s.phi = facingPhi(first.lng);
    }
    if (s.featured !== featured) {
      const fromHost = controlled && featured !== s.requested;
      s.featured = featured;
      s.requested = featured;
      s.growStart = performance.now();
      // A host that sets `active` itself gets the same turn to the front as a click.
      if (fromHost && featured !== null && s.started) turnTo(featured, false);
    }
    s.size = diameter;
    s.pin = pinSize;
    s.wide = wide;
    s.speed = rotationSpeed;
    s.reduced = reduced;
    s.controlled = controlled;
    s.pinnedNow = pinned;
    s.onChange = onActiveChange;
    s.spin = autoRotate && !reduced && !pinned && !keyboard;
    s.follow = (!autoplay || interacting) && !pinned && hoverPin === null && !keyboard && !cardHover;
    handlers.current = {
      arrive: (index) => {
        setTarget(null);
        select(index);
      },
      front: (index) => select(index),
      settle: () => setInteracting(false),
    };
    kickRef.current();
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const measure = () => setWidth(root.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    return () => observer.disconnect();
  }, []);

  // Where the leader line starts (the globe box) and ends (the card's left edge).
  const measureAnchor = useCallback(() => {
    const stage = stageRef.current;
    const box = globeBoxRef.current;
    const region = regionRef.current;
    const s = live.current;
    if (!stage || !box || !region) {
      s.anchored = false;
      return;
    }
    const sr = stage.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const rr = region.getBoundingClientRect();
    s.globeX = br.left - sr.left;
    s.globeY = br.top - sr.top;
    s.anchorX = rr.left - sr.left;
    s.anchorY = rr.top - sr.top + Math.min(44, rr.height / 2);
    s.anchored = rr.width > 0;
    kickRef.current();
  }, []);

  useLayoutEffect(() => {
    measureAnchor();
    const stage = stageRef.current;
    const region = regionRef.current;
    if (!stage || !region) return undefined;
    const observer = new ResizeObserver(measureAnchor);
    observer.observe(stage);
    observer.observe(region);
    return () => observer.disconnect();
  }, [measureAnchor, wide, diameter]);

  // Pause off-screen, in background tabs, and for reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const s = live.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      s.reduced = motion.matches;
      setReduced(motion.matches);
      kickRef.current();
    };
    const sync = () => {
      setVisible(s.onScreen && !document.hidden);
      kickRef.current();
    };
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      s.onScreen = entry?.isIntersecting ?? true;
      sync();
    });
    onMotion();
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", sync);
    observer.observe(root);
    return () => {
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", sync);
      observer.disconnect();
    };
  }, []);

  // Positions every pin (and the leader line) for the current rotation. Reads refs only, so the
  // animation loop and the first layout pass share it.
  const place = useCallback((now) => {
    const s = live.current;
    const written = writtenRef.current;
    const { vectors, size: d, phi, theta } = s;
    let front = -1;
    let frontDepth = -Infinity;
    let featuredPoint = null;
    for (let i = 0; i < vectors.length; i++) {
      const vector = vectors[i];
      if (!vector) continue;
      const point = project(vector, phi, theta, PIN_ALTITUDE);
      s.depths[i] = point.depth;
      if (point.depth > frontDepth) {
        frontDepth = point.depth;
        front = i;
      }
      const el = pinRefs.current[i];
      if (!el) continue;
      const isFeatured = i === s.featured;
      const opacity = Math.round(pinOpacity(point.depth, point.rim) * 100) / 100;
      const scale = pinScale(point.depth);
      // Every pin stays under the leader line (z 95) except the featured one, which sits on top of it.
      const z = String((isFeatured ? 100 : 0) + Math.round((point.depth + 1) * 40));
      const hit = opacity > 0.4 ? "auto" : "none";
      const prev = written[i]?.el === el ? written[i] : undefined;
      if (!prev || prev.opacity !== opacity) el.style.opacity = String(opacity);
      if (!prev || prev.z !== z) el.style.zIndex = z;
      if (!prev || prev.hit !== hit) el.style.pointerEvents = hit;
      written[i] = { el, opacity, z, hit };
      if (opacity > 0) {
        el.style.transform = `translate3d(${(point.x * d).toFixed(2)}px, ${(point.y * d).toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      if (isFeatured) featuredPoint = { x: point.x * d, y: point.y * d, depth: point.depth, scale };
    }

    // Without autoplay the card follows whichever pin the spin or a drag brings to the front.
    if (front >= 0 && front !== s.front) {
      const current = s.depths[s.front] ?? -Infinity;
      if (s.front < 0) s.front = front;
      else if (frontDepth > current + FRONT_MARGIN) {
        s.front = front;
        if (s.follow && !s.turn) handlers.current.front(front);
      }
    }

    const group = leaderRef.current;
    const line = lineRef.current;
    const startDot = startDotRef.current;
    const endDot = endDotRef.current;
    s.growing = false;
    if (!group || !line || !startDot || !endDot) return;
    const show = s.wide && s.anchored && !s.turn && !!featuredPoint && featuredPoint.depth > 0.15;
    if (show !== s.leaderShown) {
      s.leaderShown = show;
      group.style.opacity = show ? "1" : "0";
      if (show) s.growStart = now;
    }
    if (!show || !featuredPoint) return;
    const x0 = s.globeX + featuredPoint.x;
    const y0 = s.globeY + featuredPoint.y;
    const dx = s.anchorX - x0;
    const dy = s.anchorY - y0;
    const distance = Math.hypot(dx, dy) || 1;
    const gap = (s.pin / 2) * 1.35 * featuredPoint.scale + 6;
    const length = Math.max(0, distance - gap);
    const grow = s.reduced ? 1 : smooth(clamp01((now - s.growStart) / 360));
    s.growing = grow < 1;
    const sx = x0 + (dx / distance) * gap;
    const sy = y0 + (dy / distance) * gap;
    line.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${Math.max(0.001, length * grow).toFixed(2)})`;
    startDot.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px)`;
    endDot.style.transform = `translate(${s.anchorX.toFixed(2)}px, ${s.anchorY.toFixed(2)}px) scale(${grow >= 1 ? 1 : 0})`;
  }, []);

  // Place the pins before the first paint and on every resize, without waiting for WebGL.
  useLayoutEffect(() => {
    place(performance.now());
  }, [place, diameter, pinSize, featured, wide, count]);

  const hasSize = diameter > 0;

  // cobe v2 wraps its canvas in its own <div>, so React owns only the host and
  // the canvas is created imperatively.
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || !hasSize) return undefined;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    host.appendChild(canvas);

    const s = live.current;
    let globe = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: s.size,
        height: s.size,
        phi: s.phi,
        theta: s.theta,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: [0.3, 0.3, 0.3],
        markerColor: [1, 1, 1],
        glowColor: [0.5, 0.5, 0.5],
        markers: [],
        markerElevation: 0,
      });
    } catch {
      globe = null;
    }
    // cobe hands back a no-op globe when WebGL is missing; reading the context
    // back tells the two apart (it returns cobe's own context when one exists).
    const gl = globe ? canvas.getContext("webgl2") ?? canvas.getContext("webgl") : null;
    globeRef.current = globe;

    let raf = 0;
    let last = 0;
    let renderedSize = s.size;
    let phiLabel = "";
    const isBusy = () => s.dragging || s.interacting || s.turn !== null || s.growing || Math.abs(s.velocity) > 1e-4 || (s.spin && s.speed !== 0);

    const frame = (now) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const turn = s.turn;
      if (turn) {
        const t = s.reduced ? 1 : clamp01((now - turn.start) / TURN_MS);
        s.phi = turn.from + (turn.to - turn.from) * easeOutExpo(t);
        s.velocity = 0;
        if (t >= 1) {
          s.turn = null;
          s.phi = turn.to;
          if (turn.commit) handlers.current.arrive(turn.index);
        }
      } else if (!s.dragging) {
        if (Math.abs(s.velocity) > 1e-4) {
          const steps = dt * 60;
          s.phi += s.velocity * steps;
          s.velocity *= Math.pow(DRAG_FRICTION, steps);
        } else {
          s.velocity = 0;
          if (s.spin) s.phi += s.speed * dt;
        }
      }
      if (s.interacting && !s.dragging && s.velocity === 0) {
        s.interacting = false;
        handlers.current.settle();
      }
      if (globe) {
        if (s.size !== renderedSize) {
          renderedSize = s.size;
          globe.update({ phi: s.phi, theta: s.theta, width: s.size, height: s.size });
        } else {
          globe.update({ phi: s.phi, theta: s.theta });
        }
      }
      place(now);
      const label = s.phi.toFixed(2);
      if (label !== phiLabel) {
        phiLabel = label;
        host.dataset.phi = label;
      }
      if (isBusy() && s.onScreen && !document.hidden) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kickRef.current();

    // cobe uploads the land texture on image load without redrawing, so a
    // globe that is not spinning needs a few late frames to show the map.
    const retries = TEXTURE_RETRY_MS.map((ms) => window.setTimeout(() => kickRef.current(), ms));

    const onLost = (event) => {
      event.preventDefault();
      setGlState("unavailable");
    };
    const onRestored = () => setGlVersion((v) => v + 1);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    setGlState(gl ? "ready" : "unavailable");

    return () => {
      cancelAnimationFrame(raf);
      retries.forEach((id) => window.clearTimeout(id));
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      kickRef.current = () => {};
      globe?.destroy();
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      globeRef.current = null;
      host.replaceChildren();
      setGlState("pending");
    };
  }, [hasSize, dpr, glVersion]);

  // Colors follow the theme tokens; dark or light is read from the background
  // itself, whatever mechanism the site uses to switch.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const background = resolveColor(root, themeToken("background"));
    const onDark = background ? luminance(background) < 0.5 : document.documentElement.classList.contains("dark");
    setIsDark(onDark);
    const globe = globeRef.current;
    if (!globe) return;
    const base = background ?? (onDark ? [0.04, 0.04, 0.04] : [1, 1, 1]);
    const foreground = resolveColor(root, themeToken("foreground")) ?? (onDark ? [0.98, 0.98, 0.98] : [0.04, 0.04, 0.04]);
    globe.update({
      dark: onDark ? 1 : 0,
      diffuse: onDark ? 1.2 : 0.4,
      mapBrightness: onDark ? 6 : 1.2,
      baseColor: mix(base, foreground, onDark ? 0.3 : 0.05),
      glowColor: mix(base, foreground, onDark ? 0.45 : 0.14),
      markers: [],
    });
    kickRef.current();
  }, [ready, glVersion, themeTick]);

  // Autoplay: one interval per review, the turn to the next pin included.
  useEffect(() => {
    if (!running) return undefined;
    const id = window.setTimeout(() => {
      const next = ((live.current.featured ?? -1) + 1) % count;
      setTarget(next);
      turnTo(next, true);
    }, Math.max(0, interval - TURN_MS));
    return () => window.clearTimeout(id);
  }, [running, featured, interval, count, turnTo]);

  // Anything that holds autoplay also cancels a turn it had started.
  useEffect(() => {
    if (running) return;
    const s = live.current;
    if (s.turn?.commit) {
      s.turn = null;
      kickRef.current();
    }
    setTarget(null);
  }, [running]);

  // A clicked pin keeps the globe still for a while, then lets it go.
  useEffect(() => {
    if (!pinned) return undefined;
    const id = window.setTimeout(() => setPinned(false), HOLD_MS);
    const onKey = (event) => {
      if (event.key === "Escape") setPinned(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned, featured]);

  // Card swap: the old card sinks away while the new one rises into place.
  const [cards, setCards] = useState({ shown: featured, leaving: null, key: 0 });
  if (cards.shown !== featured) {
    setCards({ shown: featured, leaving: reduced ? null : cards.shown, key: cards.key + 1 });
  }
  useLayoutEffect(() => {
    // The sizer cards fix the region's size, so a swap never moves the leader's anchor: no forced layout here.
    if (cards.key === 0 || live.current.reduced) return undefined;
    const enter = cardRef.current;
    const exit = leavingRef.current;
    enter?.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: SWAP_MS, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
    exit?.animate(
      [
        { opacity: 1, transform: "translateY(0) scale(1)" },
        { opacity: 0, transform: "translateY(12px) scale(0.98)" },
      ],
      { duration: SWAP_MS, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" },
    );
    const key = cards.key;
    const id = window.setTimeout(() => setCards((c) => (c.key === key ? { ...c, leaving: null } : c)), SWAP_MS);
    return () => window.clearTimeout(id);
  }, [cards.key]);

  const step = (delta) => {
    if (count === 0) return;
    go(((((featured ?? (delta > 0 ? -1 : 0)) + delta) % count) + count) % count);
  };

  // Stable pin handlers (state is read from refs) so memoised pins skip re-rendering.
  const registerPin = useCallback((index, el) => {
    pinRefs.current[index] = el;
  }, []);

  const onPinEnter = useCallback(
    (index, event) => {
      if (event.pointerType === "touch" || live.current.dragging) return;
      // Applied synchronously: React would otherwise defer a hover update behind the
      // next frame, which on a busy main thread (software WebGL) takes hundreds of ms.
      flushSync(() => {
        setHoverPin(index);
        select(index);
      });
    },
    [select],
  );

  const onPinLeave = useCallback((index, event) => {
    if (event.pointerType === "touch") return;
    setHoverPin((current) => (current === index ? null : current));
  }, []);

  const onPinKey = useCallback(
    (index, event) => {
      const total = live.current.vectors.length;
      if (event.altKey || event.ctrlKey || event.metaKey || total === 0) return;
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % total;
      else if (event.key === "ArrowLeft") next = (index - 1 + total) % total;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = total - 1;
      else return;
      event.preventDefault();
      go(next);
      pinRefs.current[next]?.focus({ preventScroll: true });
    },
    [go],
  );

  const onPinPress = useCallback(
    (index) => {
      const s = live.current;
      if (s.moved) {
        s.moved = false;
        return;
      }
      if (s.pinnedNow && s.featured === index) {
        setPinned(false);
        return;
      }
      select(index);
      setPinned(true);
      turnTo(index, false);
    },
    [select, turnTo],
  );

  const onPinFocus = useCallback(
    (index, focusTarget) => {
      if (!focusTarget.matches(":focus-visible")) return;
      select(index);
      if ((live.current.depths[index] ?? -1) < 0.55) turnTo(index, false);
    },
    [select, turnTo],
  );

  const beginDrag = (event) => {
    const s = live.current;
    s.dragging = true;
    s.interacting = true;
    s.turn = null;
    event.currentTarget.setPointerCapture(event.pointerId);
    setInteracting(true);
    kick();
  };

  const endDrag = () => {
    const s = live.current;
    s.dragging = false;
    s.pressed = false;
    s.pointerId = -1;
    kick();
  };

  const tabStop = featured ?? 0;
  const avg = (() => {
    const rated = items.filter((item) => typeof item.rating === "number");
    if (rated.length === 0) return null;
    return (rated.reduce((sum, item) => sum + (item.rating ?? 0), 0) / rated.length).toFixed(1);
  })();
  const countries = new Set(items.map((item) => item.country ?? item.city)).size;
  const shownItem = cards.shown === null ? undefined : items[cards.shown];
  const leavingItem = cards.leaving === null ? undefined : items[cards.leaving];
  const headingSize = wide ? (width >= 1024 ? "tg-h-xl" : "tg-h-lg") : width >= 420 ? "tg-h-md" : "tg-h-sm";

  return (
    <section
      {...rest}
      ref={setRoot}
      data-slot="testimonial-globe"
      data-layout={wide ? "wide" : "stacked"}
      data-active={featured ?? ""}
      data-paused={pinned ? "true" : "false"}
      data-autoplay={running ? "running" : "held"}
      data-gl={glState}
      aria-labelledby={rest["aria-labelledby"] ?? (heading ? headingId : undefined)}
      className={cx("tg-root", className)}
      onFocus={(event) => {
        onFocus?.(event);
        if (event.target.matches(":focus-visible")) setKeyboard(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        const next = event.relatedTarget;
        if (!next || !event.currentTarget.contains(next)) setKeyboard(false);
      }}
    >
      <style>{CSS}</style>
      <div
        aria-hidden="true"
        className="tg-bgglow"
        style={{
          background: wide
            ? "radial-gradient(42% 60% at 28% 50%, color-mix(in oklab, var(--foreground) 6%, transparent), transparent 72%)"
            : "radial-gradient(70% 38% at 50% 48%, color-mix(in oklab, var(--foreground) 6%, transparent), transparent 72%)",
        }}
      />
      <div
        ref={stageRef}
        className={cx("tg-stage", wide ? "tg-stage--wide" : "tg-stage--stacked")}
        style={{
          maxWidth: MAX_CONTENT,
          paddingInline: pad,
          ...(wide ? { gridTemplateColumns: `${diameter}px minmax(0, 34rem)`, columnGap, justifyContent: "center" } : {}),
        }}
      >
        <header className={cx("tg-header", wide ? "tg-header--wide" : "tg-header--stacked")}>
          {eyebrow && <p className="tg-eyebrow">{eyebrow}</p>}
          {heading && (
            <h2 id={headingId} className={cx("tg-heading", headingSize)}>
              {heading}
            </h2>
          )}
          {caption && <p className="tg-caption">{caption}</p>}
          <div className={cx("tg-meta", wide ? "tg-meta--wide" : "tg-meta--stacked")}>
            <dl className="tg-stats">
              <div className="tg-stat">
                <dt className="tg-stat-label">{count === 1 ? "review" : "reviews"}</dt>
                <dd className="tg-stat-value">{count}</dd>
              </div>
              {avg !== null && (
                <>
                  <span aria-hidden="true" className="tg-divider" />
                  <div className="tg-stat">
                    <dt className="tg-stat-label">average</dt>
                    <dd className="tg-stat-value tg-stat-value--star">
                      <StarIcon className="tg-star-avg" />
                      {avg}
                    </dd>
                  </div>
                </>
              )}
              <span aria-hidden="true" className="tg-divider" />
              <div className="tg-stat">
                <dt className="tg-stat-label">{countries === 1 ? "country" : "countries"}</dt>
                <dd className="tg-stat-value">{countries}</dd>
              </div>
            </dl>
            {action}
          </div>
        </header>

        <div
          ref={globeBoxRef}
          data-globe-box
          className={cx("tg-globe", wide && "tg-globe--wide")}
          style={{ width: diameter, height: diameter }}
          onPointerDown={(event) => {
            if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
            const s = live.current;
            s.pressed = true;
            s.moved = false;
            s.pointerId = event.pointerId;
            s.pressX = s.lastX = event.clientX;
            s.pressY = event.clientY;
            // Input timestamps, not handler time: a busy main thread must not swallow a flick.
            s.lastMoveAt = event.timeStamp;
            s.moveGap = 0;
            s.velocity = 0;
            // A press on the bare globe grabs it at once; a press on a pin waits for the slop so it can still be a click.
            if (!event.target.closest("[data-pin]")) beginDrag(event);
          }}
          onPointerMove={(event) => {
            const s = live.current;
            if (!s.pressed || event.pointerId !== s.pointerId) return;
            if (!s.dragging) {
              if (Math.hypot(event.clientX - s.pressX, event.clientY - s.pressY) < DRAG_SLOP) return;
              s.moved = true;
              beginDrag(event);
            }
            const now = event.timeStamp;
            const delta = ((event.clientX - s.lastX) / Math.max(s.size, 1)) * Math.PI;
            const elapsed = Math.max(now - s.lastMoveAt, 1);
            s.moveGap = elapsed;
            s.lastX = event.clientX;
            s.lastMoveAt = now;
            s.phi += delta;
            s.velocity = (delta / elapsed) * (1000 / 60);
            if (Math.abs(event.clientX - s.pressX) > DRAG_SLOP) s.moved = true;
          }}
          onPointerUp={(event) => {
            const s = live.current;
            if (event.pointerId !== s.pointerId) return;
            if (s.dragging) {
              // A release counts as a flick while the pointer was still moving at its own cadence;
              // slow devices deliver moves further apart, so the grace stretches with them (up to 250 ms).
              const grace = Math.min(250, Math.max(RELEASE_GRACE_MS, s.moveGap * 1.5));
              if (s.reduced || event.timeStamp - s.lastMoveAt > grace) s.velocity = 0;
              if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
            }
            endDrag();
          }}
          onPointerCancel={() => {
            live.current.velocity = 0;
            endDrag();
          }}
          onLostPointerCapture={(event) => {
            if (event.pointerId === live.current.pointerId) endDrag();
          }}
        >
          <div aria-hidden="true" className={cx("tg-stars", !isDark && "tg-stars--light")}>
            {STARS.map((star) => (
              <span
                key={star.id}
                className="tg-star-dot"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: star.size,
                  height: star.size,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                }}
              />
            ))}
          </div>

          {glState === "unavailable" && (
            <div
              aria-hidden="true"
              data-globe-fallback
              className="tg-fallback"
              style={{
                background:
                  "radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--foreground) 12%, transparent), color-mix(in oklab, var(--foreground) 3%, transparent) 72%)",
              }}
            >
              <svg viewBox="0 0 100 100" className="tg-fallback-svg" fill="none" stroke="currentColor" strokeWidth="0.6">
                <ellipse cx="50" cy="50" rx="50" ry="14" />
                <ellipse cx="50" cy="50" rx="50" ry="32" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <ellipse cx="50" cy="50" rx="18" ry="50" />
                <ellipse cx="50" cy="50" rx="36" ry="50" />
                <line x1="50" y1="0" x2="50" y2="100" />
              </svg>
            </div>
          )}

          <div ref={canvasHostRef} data-globe aria-hidden="true" className={cx("tg-canvas", ready && "is-ready")} />

          <div className="tg-pins">
            {items.map((item, i) => (
              <Pin
                key={item.id}
                item={item}
                index={i}
                tone={toneOf(item, i)}
                size={pinSize}
                label={`${text.pin} ${item.name}, ${item.city}`}
                featured={i === featured}
                approaching={target === i}
                pressed={i === featured && pinned}
                tabbable={i === tabStop}
                register={registerPin}
                onEnter={onPinEnter}
                onLeave={onPinLeave}
                onPress={onPinPress}
                onKey={onPinKey}
                onFocusPin={onPinFocus}
              />
            ))}
          </div>
        </div>

        <div
          className={cx("tg-cardwrap", wide ? "tg-cardwrap--wide" : "tg-cardwrap--stacked")}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setCardHover(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") setCardHover(false);
          }}
        >
          <span aria-hidden="true" className="tg-cardshadow" />
          <div
            ref={regionRef}
            data-quote-region
            aria-live={running ? "off" : "polite"}
            aria-atomic="true"
            className="tg-region"
            onPointerDown={(event) => {
              if (event.pointerType === "mouse") return;
              swipeRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
            }}
            onPointerUp={(event) => {
              const swipe = swipeRef.current;
              if (!swipe || swipe.id !== event.pointerId) return;
              swipeRef.current = null;
              const dx = event.clientX - swipe.x;
              const dy = event.clientY - swipe.y;
              if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipeRef.current = null;
            }}
          >
            {items.map((item, i) => (
              <QuoteCard key={`sizer-${item.id}`} item={item} index={i} tone={toneOf(item, i)} roomy={roomy} mode="sizer" />
            ))}
            {leavingItem && cards.leaving !== null && (
              <QuoteCard key={`leaving-${cards.key}`} ref={leavingRef} item={leavingItem} index={cards.leaving} tone={toneOf(leavingItem, cards.leaving)} roomy={roomy} mode="leaving" />
            )}
            {shownItem && cards.shown !== null && (
              <QuoteCard key={`card-${cards.key}`} ref={cardRef} item={shownItem} index={cards.shown} tone={toneOf(shownItem, cards.shown)} roomy={roomy} mode="current" />
            )}
          </div>
          {count > 1 && (
            <div className={cx("tg-nav", roomy && "tg-nav--roomy")}>
              <button type="button" aria-label={text.previous} className="tg-navbtn" onClick={() => step(-1)}>
                <Chevron direction="left" />
              </button>
              <span className="tg-navcount">
                {featured === null ? "–" : featured + 1} / {count}
              </span>
              <button type="button" aria-label={text.next} className="tg-navbtn" onClick={() => step(1)}>
                <Chevron direction="right" />
              </button>
            </div>
          )}
        </div>

        {wide && (
          <svg aria-hidden="true" data-leader className="tg-leader">
            <g ref={leaderRef} className="tg-leader-g">
              <line ref={lineRef} x1="0" y1="0" x2="1" y2="0" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <circle ref={startDotRef} r="2.5" className="tg-dot-start" />
              <circle ref={endDotRef} r="3.5" className="tg-dot-end" strokeWidth="1.2" />
            </g>
          </svg>
        )}
      </div>
    </section>
  );
}

export default TestimonialGlobe;
