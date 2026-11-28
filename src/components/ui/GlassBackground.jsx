import { img, srcSet } from "@/data/site";

const DEFAULT_BG = img("pedal-boating-2.png");

/**
 * Fixed, tinted resort photo behind every page (see .glass-bg in glass.css).
 * Rendered once in MainLayout; sections without their own background show it,
 * and the frosted cards blur it.
 */
export default function GlassBackground({ src = DEFAULT_BG }) {
  return (
    <>
      <img className="glass-bg" src={src} srcSet={srcSet(src)} sizes="100vw" alt="" aria-hidden="true" fetchPriority="high" />
      <div className="glass-bg-tint" aria-hidden="true" />
    </>
  );
}
