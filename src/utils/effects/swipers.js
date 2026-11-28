import Swiper from "swiper";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";

// Same configuration as the template's main.js
const navigation = { nextEl: ".slider-prev", prevEl: ".slider-next" };
const bp = ([xxl, xl, lg, md, sm, xs, base]) => ({
  1920: { slidesPerView: xxl },
  1400: { slidesPerView: xl },
  1200: { slidesPerView: lg },
  992: { slidesPerView: md },
  768: { slidesPerView: sm },
  576: { slidesPerView: xs },
  0: { slidesPerView: base },
});
const base = { speed: 1500, spaceBetween: 30, loop: true, autoplay: false };

export const SLIDERS = {
  ".destination__swiper": { ...base, slidesPerView: 3, breakpoints: bp([4, 4, 4, 3, 2, 1, 1]), navigation },
  ".band-active": { ...base, slidesPerView: 5, breakpoints: bp([5, 5, 5, 4, 2, 2, 1]) },
  ".popular__slider__active": { ...base, slidesPerView: 4, breakpoints: bp([4, 4, 3, 3, 2, 1, 1]), navigation },
  ".popular__slider__active_2": { ...base, slidesPerView: 4, breakpoints: bp([3, 3, 3, 3, 2, 1, 1]), navigation },
  ".testimonial-active": { ...base, slidesPerView: 3, breakpoints: bp([2, 2, 2, 2, 1, 1, 1]), navigation },
  ".gallary-active": {
    ...base,
    spaceBetween: 25,
    slidesPerView: 1.5,
    centeredSlides: true,
    breakpoints: bp([5, 5, 4, 3, 2, 1, 1]),
    navigation,
  },
  ".testimonial__active2": { ...base, slidesPerView: 3, breakpoints: bp([1, 1, 1, 1, 1, 1, 1]), navigation },
  ".slider__active": {
    loop: true,
    autoplay: { delay: 10000, disableOnInteraction: false },
    effect: "fade",
    navigation,
    pagination: { el: ".travel-slider-dots", clickable: true },
  },
  ".testimonial__active_3": { ...base, slidesPerView: 3, breakpoints: bp([3, 3, 3, 3, 2, 1, 1]), navigation },
  ".facilities__swiper": { ...base, slidesPerView: 3, breakpoints: bp([2, 2, 2, 1, 2, 1, 1]), navigation },
  ".destination__swiper__inner": { ...base, slidesPerView: 3, breakpoints: bp([1, 1, 1, 1, 2, 1, 1]), navigation },
};

/** Initialise every template slider found in the DOM. Returns a cleanup function. */
export function initSwipers(root = document) {
  const instances = [];
  Object.entries(SLIDERS).forEach(([selector, options]) => {
    root.querySelectorAll(selector).forEach((el) => {
      if (el.swiper) return;
      instances.push(new Swiper(el, { modules: [Navigation, Pagination, Autoplay, EffectFade], ...options }));
    });
  });
  return () => instances.forEach((s) => s && !s.destroyed && s.destroy(true, true));
}
