import { useLayoutEffect } from "react";
import lightThemeCss from "@/assets/css/style-light.css?inline";

const SITE = "Amegundi Resort";

/**
 * Per-page settings.
 * @param {object}  options
 * @param {string}  options.title      document title prefix
 * @param {"light"} [options.theme]    "light" loads style-light.css (used by the Light/Dark demo variants)
 * @param {object}  [options.bodyStyle] inline styles applied to <body> while the page is shown
 */
export default function usePageMeta({ title, theme, bodyStyle } = {}) {
  const bodyKey = JSON.stringify(bodyStyle || {});

  useLayoutEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;

    let themeEl = null;
    if (theme === "light") {
      themeEl = document.createElement("style");
      themeEl.dataset.theme = "light";
      themeEl.textContent = lightThemeCss;
      document.head.appendChild(themeEl);
    }

    const styles = JSON.parse(bodyKey);
    const previous = {};
    Object.entries(styles).forEach(([key, value]) => {
      previous[key] = document.body.style[key];
      document.body.style[key] = value;
    });

    return () => {
      themeEl?.remove();
      Object.entries(previous).forEach(([key, value]) => {
        document.body.style[key] = value;
      });
    };
  }, [title, theme, bodyKey]);
}
