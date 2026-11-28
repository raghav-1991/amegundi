import { useEffect, useState } from "react";

/**
 * Full-screen preloader (".preloader" from the template).
 * - Default: shown on first load, then fades out (200ms delay + 500ms fade, like the jQuery version).
 * - forceVisible: always shown (used as the Suspense fallback while a page chunk loads).
 */
export default function Preloader({ forceVisible = false }) {
  const [stage, setStage] = useState("visible"); // visible -> fading -> hidden

  useEffect(() => {
    if (forceVisible) return undefined;
    const t1 = setTimeout(() => setStage("fading"), 200);
    const t2 = setTimeout(() => setStage("hidden"), 700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [forceVisible]);

  if (!forceVisible && stage === "hidden") return null;

  return (
    <div
      className="preloader"
      style={stage === "fading" ? { opacity: 0, transition: "opacity 500ms ease" } : undefined}
    >
      <div className="loader" />
    </div>
  );
}
