import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * GSAP animations from the template's main.js:
 * image reveal, pinned panels, testimonial sticky box and SplitText heading effects.
 * Everything is created inside a gsap.context so it can be reverted on route change.
 */
export function initGsapAnimations() {
  let cancelled = false;
  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    /* Image Reveal Animation */
    document.querySelectorAll(".reveal").forEach((container) => {
      const image = container.querySelector("img");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: container, toggleActions: "play none none none" },
      });
      tl.set(container, { autoAlpha: 1 });
      tl.from(container, { duration: 1, xPercent: -100, ease: "power2.out" });
      if (image) tl.from(image, { duration: 1, xPercent: 100, scale: 1, ease: "power2.out" }, "<");
    });

    /* Panel pin section (desktop only) */
    mm.add("(min-width: 1199px)", () => {
      document.querySelectorAll(".tp-panel-pin").forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          pin: section,
          scrub: 1,
          start: section.dataset.start || "top 10%",
          end: section.dataset.end || "bottom 99%",
          endTrigger: ".tp-panel-pin-area",
          pinSpacing: false,
        });
      });
    });

    /* Testimonial sticky right box */
    const width = window.innerWidth;
    const stickyBox = document.getElementById("sticky-box");
    const scrollContainer = document.getElementById("scroll-container");
    if (width >= 1200 && stickyBox && scrollContainer) {
      ScrollTrigger.create({
        trigger: stickyBox,
        start: "top 9%",
        endTrigger: scrollContainer,
        end: width >= 1700 ? "bottom 103.2%" : width >= 1400 ? "bottom 180%" : "bottom 160%",
        pin: true,
        pinSpacing: false,
        scrub: false,
      });
    }
  });

  /* Text Effect Animation (waits for web fonts, like the original) */
  const initHeadingAnimation = () => {
    if (cancelled) return;
    ctx.add(() => {
      document.querySelectorAll(".text-effect").forEach((el) => {
        const split = new SplitText(el, { type: "lines,words,chars", linesClass: "split-line" });
        gsap.set(split.chars, { opacity: 0.3, x: "-7" });
        gsap.to(split.chars, {
          scrollTrigger: { trigger: el, start: "top 92%", end: "top 60%", scrub: 1 },
          x: "0",
          y: "0",
          opacity: 1,
          duration: 0.7,
          stagger: 0.2,
        });
      });

      document.querySelectorAll(".text-anime-1").forEach((el) => {
        const split = new SplitText(el, { type: "chars, words" });
        gsap.from(split.words, {
          duration: 1,
          delay: 0.5,
          x: 20,
          autoAlpha: 0,
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      document.querySelectorAll(".text-anime-2").forEach((el) => {
        const split = new SplitText(el, { type: "chars, words" });
        gsap.from(split.chars, {
          duration: 1,
          delay: 0.1,
          x: 20,
          autoAlpha: 0,
          stagger: 0.03,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      document.querySelectorAll(".text-anime-3").forEach((el) => {
        const split = new SplitText(el, { type: "lines,words,chars", linesClass: "split-line" });
        gsap.set(el, { perspective: 400 });
        gsap.set(split.chars, { opacity: 0, x: "50" });
        gsap.to(split.chars, {
          scrollTrigger: { trigger: el, start: "top 90%" },
          x: "0",
          y: "0",
          rotateX: "0",
          opacity: 1,
          duration: 1,
          ease: "back.out",
          stagger: 0.02,
        });
      });
    });
  };
  if (document.fonts?.ready) document.fonts.ready.then(initHeadingAnimation);
  else initHeadingAnimation();

  /* Recalculate trigger positions once images have loaded */
  const pending = Array.from(document.images).filter((img) => !img.complete);
  let left = pending.length;
  const onImg = () => {
    left -= 1;
    if (left <= 0 && !cancelled) ScrollTrigger.refresh();
  };
  pending.forEach((img) => {
    img.addEventListener("load", onImg, { once: true });
    img.addEventListener("error", onImg, { once: true });
  });
  const onWindowLoad = () => !cancelled && ScrollTrigger.refresh();
  window.addEventListener("load", onWindowLoad);

  return () => {
    cancelled = true;
    window.removeEventListener("load", onWindowLoad);
    pending.forEach((img) => {
      img.removeEventListener("load", onImg);
      img.removeEventListener("error", onImg);
    });
    mm.revert();
    ctx.revert();
  };
}
