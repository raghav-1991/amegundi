import { useEffect, useRef, useState } from "react";

/**
 * Renders `children` only once the placeholder comes within `margin` of the viewport, so heavy
 * sections (WebGL scenes, big libraries, many images) don't load with the page.
 * Until then it keeps the space with `minHeight` so the page doesn't jump.
 */
export default function LazyMount({ children, minHeight = 400, margin = "600px", className }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return undefined;
    if (!("IntersectionObserver" in window)) {
      setShow(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show, margin]);

  if (show) return children;
  return <div ref={ref} className={className} style={{ minHeight }} aria-hidden="true" />;
}
