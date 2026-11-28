import { useEffect, useRef, useState } from "react";

/**
 * Number Ticker (21st.dev / Magic UI style): counts up with an ease-out curve
 * the first time it scrolls into view.
 */
export default function NumberTicker({ value, duration = 1800, className, as: Tag = "span" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <Tag ref={ref} className={className}>
      {display.toLocaleString("en-IN")}
    </Tag>
  );
}
