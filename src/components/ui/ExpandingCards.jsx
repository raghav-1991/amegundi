import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { srcSet } from "@/data/site";

/*
 * Expanding cards (ported from expanding-cards.tsx for this project: React + Vite, no Tailwind /
 * TypeScript). A row of image cards; the active one widens (5fr vs 1fr) and reveals its icon, title
 * and description. Hover, focus or tap a card to open it. Below 1024px the cards stack vertically.
 *
 * Changes from the original:
 *  - Tailwind utilities → scoped "ec-" classes below
 *  - items may carry `kicker` (small label above the title)
 *  - autoplay (ms): open the next card on a timer; held on hover, keyboard focus, off-screen and for
 *    reduced motion, and restarted whenever a card opens (so a visitor's pick gets the full interval)
 *  - ctaLabel: a small green link on the open card to item.linkHref; onNavigate(href, event) lets the
 *    host handle it (e.g. client-side routing)
 *
 * items: [{ id, title, description, imgSrc, icon, linkHref, kicker? }]
 */

// side-by-side from here up; below it the cards stack (8 cards need ~1000px to open one properly)
const DESKTOP_MIN = 1024;

const CSS = `
.ec-list{width:100%;max-width:72rem;margin:0 auto;padding:0;list-style:none;display:grid;gap:8px;height:680px;transition:grid-template-columns .5s ease-out,grid-template-rows .5s ease-out}
.ec-item{position:relative;cursor:pointer;overflow:hidden;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:#1a2f34;color:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);min-height:0;min-width:0;outline:none}
.ec-item:focus-visible{box-shadow:0 0 0 2px var(--ec-accent,#339934)}
.ec-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none;transform:scale(1.1);filter:grayscale(1);transition:all .3s ease-out}
.ec-item[data-active=true] .ec-img{transform:scale(1);filter:grayscale(0)}
.ec-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.8),rgba(0,0,0,.4) 50%,transparent)}
.ec-body{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:16px}
.ec-vtitle{display:none;margin:0;transform-origin:left;transform:rotate(90deg);font-size:14px;line-height:20px;font-weight:300;text-transform:uppercase;letter-spacing:.05em;color:rgba(255,255,255,.8);white-space:nowrap;opacity:1;transition:all .3s ease-out}
.ec-item[data-active=true] .ec-vtitle{opacity:0}
.ec-reveal{opacity:0;transition:all .3s ease-out}
.ec-item[data-active=true] .ec-reveal{opacity:1}
.ec-icon{color:rgba(255,255,255,.9);transition-delay:75ms}
.ec-icon svg{display:block}
.ec-kicker{margin:0;font-size:11px;line-height:1;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#9fe0a0;transition-delay:110ms}
.ec-title{margin:0;font-family:var(--title-font,inherit);font-size:28px;line-height:1.1;font-weight:400;letter-spacing:.5px;color:#fff;transition-delay:150ms}
.ec-desc{margin:0;width:100%;max-width:20rem;font-size:14px;line-height:20px;color:rgba(255,255,255,.8);transition-delay:225ms}
.ec-cta{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;margin-top:4px;padding:6px 12px;border-radius:999px;background:var(--ec-accent,#339934);color:#fff;font-size:11px;line-height:1;font-weight:700;letter-spacing:.08em;text-transform:uppercase;transition-delay:260ms;box-shadow:0 4px 12px -4px rgba(0,0,0,.5)}
.ec-cta:hover{color:#fff;filter:brightness(1.12)}
.ec-cta:focus-visible{outline:2px solid #fff;outline-offset:2px}
.ec-item:not([data-active=true]) .ec-cta{pointer-events:none}
/* stacked layout: the closed strips show their name across the middle */
@media (max-width:1023px){
  .ec-vtitle{display:block;position:absolute;left:16px;right:16px;top:50%;transform:translateY(-50%);font-size:13px;font-weight:600;letter-spacing:.12em;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.6);overflow:hidden;text-overflow:ellipsis}
}
@media (min-width:1024px){
  .ec-list{height:500px}
  .ec-item{min-width:80px}
  .ec-vtitle{display:block}
}
@media (prefers-reduced-motion:reduce){.ec-list,.ec-img,.ec-vtitle,.ec-reveal{transition:none}}
`;

export const ExpandingCards = forwardRef(function ExpandingCards(
  { className, items, defaultActiveIndex = 0, ctaLabel, onNavigate, accent = "#339934", autoplay = 0, style, ...props },
  ref,
) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [isDesktop, setIsDesktop] = useState(false);

  // autoplay
  const listRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const el = listRef.current;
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
    if (!autoplay || items.length < 2 || reduced || hovered || keyboard || !inView) return undefined;
    const id = setTimeout(() => setActiveIndex((i) => ((i ?? -1) + 1) % items.length), autoplay);
    return () => clearTimeout(id);
  }, [autoplay, items.length, reduced, hovered, keyboard, inView, activeIndex]);
  const setRefs = (el) => {
    listRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= DESKTOP_MIN);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const gridStyle = useMemo(() => {
    if (activeIndex === null) return {};
    const tracks = items.map((_, index) => (index === activeIndex ? "5fr" : "1fr")).join(" ");
    return isDesktop ? { gridTemplateColumns: tracks } : { gridTemplateRows: tracks };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, items.length, isDesktop]);

  return (
    <>
    <style>{CSS}</style>
    <ul
      ref={setRefs}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocusCapture={(e) => setKeyboard(e.target.matches(":focus-visible"))}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setKeyboard(false);
      }}
      className={"ec-list" + (className ? " " + className : "")}
      style={{ "--ec-accent": accent, ...gridStyle, ...(isDesktop ? { gridTemplateRows: "1fr" } : { gridTemplateColumns: "1fr" }), ...style }}
      {...props}
    >
      {items.map((item, index) => {
        const active = activeIndex === index;
        return (
          <li
            key={item.id}
            className="ec-item"
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            tabIndex={0}
            data-active={active}
            aria-expanded={active}
          >
            <img src={item.imgSrc} srcSet={srcSet(item.imgSrc)} sizes="(max-width: 1023px) 100vw, 870px" alt={item.title} className="ec-img" loading="lazy" decoding="async" draggable={false} />
            <div className="ec-shade" />
            <article className="ec-body">
              <h3 className="ec-vtitle" aria-hidden="true">
                {item.title}
              </h3>
              <div className="ec-reveal ec-icon">{item.icon}</div>
              {item.kicker ? <p className="ec-reveal ec-kicker">{item.kicker}</p> : null}
              <h3 className="ec-reveal ec-title">{item.title}</h3>
              <p className="ec-reveal ec-desc">{item.description}</p>
              {ctaLabel && item.linkHref ? (
                <a
                  className="ec-reveal ec-cta"
                  href={item.linkHref}
                  tabIndex={active ? 0 : -1}
                  aria-label={`${ctaLabel}: ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(item.linkHref, e);
                    }
                  }}
                >
                  {ctaLabel}
                  <ArrowRight size={12} strokeWidth={2.6} aria-hidden="true" />
                </a>
              ) : null}
            </article>
          </li>
        );
      })}
    </ul>
    </>
  );
});

export default ExpandingCards;
