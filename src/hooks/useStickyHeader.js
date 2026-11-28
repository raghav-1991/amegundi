import { useEffect, useState } from "react";

/** true once the page is scrolled past `offset` px (adds ".sticky" to the header). */
export default function useStickyHeader(offset = 100) {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return sticky;
}
