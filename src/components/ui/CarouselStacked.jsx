import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { srcSet } from "@/data/site";

/*
 * Stacked card carousel (ported from carousel-07.tsx for this project: React + Vite, no Tailwind /
 * TypeScript / shadcn). Drag or flick sideways; the cards fan out, tilt and settle on a spring.
 *
 * Changes from the original:
 *  - slides come in as a prop: [{ image, title, description, badge }]
 *  - Tailwind utilities → scoped "cs-" classes below; the shadcn <Badge> is a styled <span>
 *  - onSelect(index): a tap (no drag) on the front card selects it, so it can link somewhere;
 *    a tap on a side card brings that side forward instead
 *  - ctaLabel: a small "View more" style button under each description (part of the tappable card)
 *  - autoplay (ms): move to the next card on a timer; held on hover, drag, keyboard focus,
 *    off-screen and for reduced motion
 *  - ← / → keys move the stack when it has focus, Enter selects the front card
 */

const CSS = `
.cs-root{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;padding:40px 0;overflow:hidden;user-select:none;-webkit-user-select:none;outline:none}
.cs-root:focus-visible .cs-stage{outline:2px solid var(--primary-color,#339934);outline-offset:6px;border-radius:24px}
.cs-stage{position:relative;width:100%;max-width:80rem;height:24rem;display:flex;align-items:center;justify-content:center}
.cs-drag{position:absolute;inset:0;z-index:150;cursor:grab;touch-action:pan-y}
.cs-drag:active{cursor:grabbing}
.cs-card{position:absolute;border-radius:16px;overflow:hidden;background:#24393e;pointer-events:none;width:13.2rem;height:16.8rem;box-shadow:0 20px 40px -18px rgba(0,0,0,.7)}
.cs-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;max-width:none;transition:transform .7s}
.cs-root:hover .cs-card.is-front .cs-img{transform:scale(1.1)}
.cs-dim{position:absolute;inset:0;background:#000;pointer-events:none}
.cs-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.8),rgba(0,0,0,.2) 50%,transparent)}
.cs-badge{position:absolute;top:12px;right:12px;display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.95);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);font-size:12px;line-height:16px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#000}
.cs-text{position:absolute;bottom:20px;left:12px;right:12px;color:#fff;text-align:center}
.cs-title{margin:0 0 2px;font-size:14px;font-weight:700;line-height:1.25;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.4)}
.cs-desc{margin:0;font-size:12px;line-height:16px;color:rgba(255,255,255,.7);font-style:italic;font-weight:500;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.cs-cta{display:inline-flex;align-items:center;gap:5px;margin-top:8px;padding:5px 11px;border-radius:999px;background:var(--cs-cta,#339934);color:#fff;font-size:10px;line-height:1;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-style:normal;box-shadow:0 4px 12px -4px rgba(0,0,0,.5)}
.cs-cta svg{width:11px;height:11px}
@media (max-width:639px){.cs-desc{display:none}.cs-cta{margin-top:6px}}
@media (min-width:640px){
  .cs-stage{height:33.6rem}
  .cs-card{width:16.8rem;height:24rem}
  .cs-badge{top:20px;right:20px;padding:4px 12px}
  .cs-text{bottom:32px;left:20px;right:20px;text-align:left}
  .cs-title{font-size:18px;margin-bottom:4px}
}
@media (min-width:1024px){
  .cs-stage{height:38.4rem}
  .cs-card{width:19.2rem;height:28.8rem}
  .cs-badge{top:24px;right:24px}
  .cs-text{bottom:40px;left:24px;right:24px}
  .cs-title{font-size:20px}
}
@media (prefers-reduced-motion:reduce){.cs-img{transition:none}}
`;

const getCarouselConfig = (width) => {
  if (width < 640) {
    return { distanceDivisor: 120, velocityDivisor: 500, sensitivity: 180, xMultiplier: 108, yMultiplier: 24, rotationMultiplier: 8, scaleReduction: 0.06 };
  }
  if (width < 1024) {
    return { distanceDivisor: 160, velocityDivisor: 650, sensitivity: 220, xMultiplier: 156, yMultiplier: 36, rotationMultiplier: 10, scaleReduction: 0.09 };
  }
  return { distanceDivisor: 200, velocityDivisor: 800, sensitivity: 250, xMultiplier: 204, yMultiplier: 48, rotationMultiplier: 12, scaleReduction: 0.12 };
};

const SPRING = { type: "spring", stiffness: 200, damping: 30, mass: 1 };

export default function CarouselStacked({ slides = [], onSelect, label = "Carousel", className, autoplay = 0, ctaLabel, ctaColor = "#339934" }) {
  const rootRef = useRef(null);
  const scrollProgress = useMotionValue(0);
  const startProgress = useRef(0);
  // set when a press turns into a drag, so releasing a drag never counts as a tap
  const dragged = useRef(false);
  const [windowWidth, setWindowWidth] = useState(0);
  const [front, setFront] = useState(0);

  const total = slides.length;

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // which slide is in front (for the hover zoom, taps and the accessible label)
  useEffect(() => {
    if (!total) return undefined;
    return scrollProgress.on("change", (p) => setFront(((Math.round(p) % total) + total) % total));
  }, [scrollProgress, total]);

  const config = useMemo(() => getCarouselConfig(windowWidth), [windowWidth]);

  const handleDragStart = () => {
    dragged.current = true;
    startProgress.current = scrollProgress.get();
  };

  const handleDragEnd = (_, info) => {
    const dragDistance = info.offset.x;
    const velocity = info.velocity.x;

    const distanceShift = -dragDistance / config.distanceDivisor;
    const velocityShift = -velocity / config.velocityDivisor;

    let totalShift = Math.round(distanceShift + velocityShift);
    totalShift = Math.max(-3, Math.min(3, totalShift));

    const target = Math.round(startProgress.current) + totalShift;

    setMoveId((m) => m + 1);
    animate(scrollProgress, target, SPRING);
  };

  // bumps on every move (button, key, autoplay, drag release) so autoplay times from the start of the move
  const [moveId, setMoveId] = useState(0);
  const go = (dir) => {
    setMoveId((m) => m + 1);
    animate(scrollProgress, Math.round(scrollProgress.get()) + dir, SPRING);
  };
  const goRef = useRef(go);
  goRef.current = go;

  // autoplay: one timer, restarted at the start of every move; held while anything else is going on
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const el = rootRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const io = el ? new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 }) : null;
    if (el) io.observe(el);
    return () => {
      mq.removeEventListener("change", onMq);
      io?.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!autoplay || total < 2 || reduced || hovered || dragging || keyboard || !inView) return undefined;
    const id = setTimeout(() => goRef.current(1), autoplay);
    return () => clearTimeout(id);
  }, [autoplay, total, reduced, hovered, dragging, keyboard, inView, moveId]);

  // a tap on the front card selects it; a tap beside it brings that side forward
  const handleTap = (event, info) => {
    if (dragged.current) return;
    const card = rootRef.current?.querySelector(".cs-card.is-front");
    const r = card?.getBoundingClientRect();
    const x = info?.point?.x != null ? info.point.x - window.scrollX : event?.clientX;
    if (!r || x == null || (x >= r.left && x <= r.right)) onSelect?.(front);
    else goRef.current(x < r.left ? -1 : 1);
  };

  if (!total) return null;

  return (
    <div
      ref={rootRef}
      className={"cs-root" + (className ? " " + className : "")}
      style={{ "--cs-cta": ctaColor }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={(e) => setKeyboard(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboard(false)}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "Enter" && onSelect) onSelect(front);
        else return;
        e.preventDefault();
      }}
    >
      <style>{CSS}</style>
      <p className="visually-hidden" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {slides[front].title}: {slides[front].description}
      </p>
      <div className="cs-stage">
        {/* Transparent Drag Surface */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragStart={() => {
            setDragging(true);
            handleDragStart();
          }}
          onDrag={(_, info) => {
            const delta = -info.delta.x / config.sensitivity;
            scrollProgress.set(scrollProgress.get() + delta);
          }}
          onDragEnd={(e, info) => {
            setDragging(false);
            handleDragEnd(e, info);
          }}
          onPointerDown={() => {
            dragged.current = false;
          }}
          onTap={handleTap}
          className="cs-drag"
        />

        {slides.map((slide, i) => (
          <Card key={i} slide={slide} index={i} total={total} progress={scrollProgress} config={config} isFront={i === front} ctaLabel={ctaLabel} />
        ))}
      </div>
    </div>
  );
}

function Card({ slide, index, total, progress, config, isFront, ctaLabel }) {
  const offset = useTransform(progress, (p) => {
    let diff = (index - p) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  });

  const x = useTransform(offset, (o) => o * config.xMultiplier);
  const rotate = useTransform(offset, (o) => {
    const absO = Math.abs(o);
    if (absO < 0.05) return 0;
    return o * config.rotationMultiplier;
  });
  const y = useTransform(offset, (o) => {
    const absO = Math.abs(o);
    if (absO < 0.05) return 0;
    return absO * config.yMultiplier;
  });
  const scale = useTransform(offset, (o) => 1 - Math.abs(o) * config.scaleReduction);
  const opacity = useTransform(offset, [-total / 2, -total / 2 + 0.5, 0, total / 2 - 0.5, total / 2], [0, 1, 1, 1, 0]);
  const zIndex = useTransform(offset, (o) => Math.round(100 - Math.abs(o) * 10));
  const dim = useTransform(offset, [-2, -0.5, 0, 0.5, 2], [0.5, 0.2, 0, 0.2, 0.5]);
  const textOpacity = useTransform(offset, [-0.5, 0, 0.5], [0, 1, 0]);

  return (
    <motion.div style={{ x, rotate, y, scale, opacity, zIndex }} className={"cs-card" + (isFront ? " is-front" : "")} aria-hidden={!isFront}>
      <img src={slide.image} srcSet={srcSet(slide.image)} sizes="(max-width: 639px) 470px, (max-width: 1023px) 670px, 800px" alt={slide.title} className="cs-img" draggable={false} loading="lazy" decoding="async" />
      <motion.div style={{ opacity: dim }} className="cs-dim" />
      <div className="cs-shade" />
      <span className="cs-badge">{slide.badge}</span>
      <div className="cs-text">
        <motion.p style={{ opacity: textOpacity }} className="cs-title">
          {slide.title}
        </motion.p>
        <motion.p style={{ opacity: textOpacity }} className="cs-desc">
          {slide.description}
        </motion.p>
        {ctaLabel ? (
          // visual only: the whole front card is the tap target (it sits under the drag surface)
          <motion.span style={{ opacity: textOpacity }} className="cs-cta" aria-hidden="true">
            {ctaLabel}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.span>
        ) : null}
      </div>
    </motion.div>
  );
}
