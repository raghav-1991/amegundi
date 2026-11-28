import { useEffect } from "react";
import { initTemplateEffects } from "@/utils/effects";

/**
 * Renders nothing. Mounted next to the routed page (keyed by pathname in MainLayout),
 * it scrolls to the top and boots the template plugins once the new page is in the DOM.
 */
export default function TemplateEffects() {
  useEffect(() => {
    window.scrollTo(0, 0);
    return initTemplateEffects();
  }, []);

  return null;
}
