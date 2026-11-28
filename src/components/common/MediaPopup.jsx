import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * React replacement for Magnific Popup.
 * Any `<a className="popup-image" href="img.jpg">` or `<a className="popup-video" href="youtube-url">`
 * on the page opens here. The markup re-uses the template's magnific-popup.css classes.
 */

const OPEN_EVENT = "amg:open-images";

/**
 * Open the image popup from code (for things that aren't links, e.g. a WebGL scene):
 * openImagePopup(["/a.webp", "/b.webp"], 1)
 */
export function openImagePopup(items, index = 0) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { items, index } }));
}

function toEmbedUrl(url) {
  try {
    const u = new URL(url, window.location.href);
    const host = u.hostname.replace(/^www\./, "");
    let id = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host.endsWith("youtube.com")) {
      if (u.searchParams.get("v")) id = u.searchParams.get("v");
      else {
        const m = u.pathname.match(/\/(shorts|embed|live)\/([^/?#]+)/);
        if (m) id = m[2];
      }
    }
    if (id) return `https://www.youtube.com/embed/${id}?autoplay=1`;
    const vimeo = host.endsWith("vimeo.com") && u.pathname.match(/\/(\d+)/);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  } catch {
    /* fall through */
  }
  return url;
}

export default function MediaPopup() {
  const [popup, setPopup] = useState(null); // { type: 'image'|'video', items: [], index }
  const { pathname } = useLocation();

  const close = useCallback(() => setPopup(null), []);
  const go = useCallback(
    (dir) => setPopup((p) => (p ? { ...p, index: (p.index + dir + p.items.length) % p.items.length } : p)),
    []
  );

  // Delegate clicks from anywhere in the page
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.("a.popup-image, a.popup-video");
      if (!link) return;
      e.preventDefault();
      if (link.classList.contains("popup-video")) {
        setPopup({ type: "video", items: [toEmbedUrl(link.getAttribute("href"))], index: 0 });
      } else {
        const links = Array.from(document.querySelectorAll("a.popup-image"));
        setPopup({ type: "image", items: links.map((a) => a.getAttribute("href")), index: links.indexOf(link) });
      }
    };
    // openImagePopup(items, index)
    const onOpen = (e) => {
      const { items = [], index = 0 } = e.detail || {};
      if (items.length) setPopup({ type: "image", items, index: Math.max(0, Math.min(index, items.length - 1)) });
    };
    document.addEventListener("click", onClick);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  // Keyboard + lock page scroll while open
  useEffect(() => {
    if (!popup) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (popup.type === "image" && e.key === "ArrowLeft") go(-1);
      if (popup.type === "image" && e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [popup, close, go]);

  useEffect(close, [pathname, close]);

  if (!popup) return null;

  const isImage = popup.type === "image";
  const src = popup.items[popup.index];
  const onWrapClick = (e) => {
    if (e.target.closest(".mfp-content") && !e.target.classList.contains("mfp-close")) return;
    if (e.target.closest(".mfp-arrow")) return;
    close();
  };

  return (
    <>
      <div className={`mfp-bg mfp-ready${isImage ? "" : " mfp-fade"}`} />
      <div
        className={`mfp-wrap mfp-close-btn-in mfp-auto-cursor mfp-ready${isImage ? " mfp-gallery" : " mfp-fade"}`}
        tabIndex={-1}
        style={{ overflowX: "hidden", overflowY: "auto" }}
        onClick={onWrapClick}
      >
        <div className={`mfp-container mfp-s-ready ${isImage ? "mfp-image-holder" : "mfp-iframe-holder"}`}>
          <div className="mfp-content">
            {isImage ? (
              <div className="mfp-figure">
                <button title="Close (Esc)" type="button" className="mfp-close" onClick={close}>
                  ×
                </button>
                <figure>
                  <img
                    className="mfp-img"
                    src={src}
                    alt=""
                    style={{ maxHeight: window.innerHeight - 80, cursor: popup.items.length > 1 ? "pointer" : undefined }}
                    onClick={() => popup.items.length > 1 && go(1)}
                  />
                  <figcaption>
                    <div className="mfp-bottom-bar">
                      <div className="mfp-title" />
                      {popup.items.length > 1 && (
                        <div className="mfp-counter">
                          {popup.index + 1} of {popup.items.length}
                        </div>
                      )}
                    </div>
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="mfp-iframe-scaler">
                <button title="Close (Esc)" type="button" className="mfp-close" onClick={close}>
                  ×
                </button>
                <iframe
                  className="mfp-iframe"
                  src={src}
                  title="Video"
                  frameBorder="0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
          {isImage && popup.items.length > 1 && (
            <>
              <button
                title="Previous (Left arrow key)"
                type="button"
                className="mfp-arrow mfp-arrow-left mfp-prevent-close"
                onClick={() => go(-1)}
              />
              <button
                title="Next (Right arrow key)"
                type="button"
                className="mfp-arrow mfp-arrow-right mfp-prevent-close"
                onClick={() => go(1)}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}
