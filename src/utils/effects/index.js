import { initSwipers } from "./swipers";
import { initGsapAnimations } from "./gsapAnimations";
import { initWow } from "./wow";
import { initCounters, initDomEvents, initTilt, initTyping } from "./misc";
import { initModernEffects } from "./modernEffects";

/**
 * Initialise every template plugin for the page currently in the DOM.
 * Returns one cleanup function that tears everything down again.
 */
export function initTemplateEffects() {
  const cleanups = [
    initSwipers(),
    initTilt(),
    initWow(),
    initCounters(),
    initTyping(),
    initGsapAnimations(),
    initDomEvents(),
    initModernEffects(),
  ];
  return () => cleanups.forEach((cleanup) => cleanup?.());
}

export { initSwipers, initGsapAnimations, initWow, initCounters, initTilt, initTyping, initDomEvents };
