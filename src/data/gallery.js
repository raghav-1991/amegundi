import { img } from "./site";

/** Home page "CHECKOUT OUR GALLERY" */
export const homeGallery = [
  "gallery-img20.png",
  "gallery-image-2.png",
  "gallery-home-1.png",
  "gallery-image-4.png",
  "gallery-image-5.png",
  "gallery-image-6.png",
  "gallery-image-7.png",
  "gallery-home-3.png",
  "gallery-home-2.png",
  "gallery-image-10.png",
  "gallery-image-12.png",
  "gallery-image-13.png",
  "gallery-image-14.png",
  "gallery-image-15.png",
  "gallery-image-16.png",
  "new-gallery-1.jpg",
  "new-gallery-2.jpg",
  "new-gallery-3.jpg",
  "new-gallery-4.jpg",
  "new-gallery-5.jpg",
  "new-gallery-6.jpg",
  "new-gallery-7.jpg",
  "new-gallery-8.jpg",
].map(img);

/** Gallery page */
export const galleryPage = [
  "gallery-img20.png",
  "gallery-banner2.png",
  "gallery-banner4.png",
  ...Array.from({ length: 16 }, (_, i) => `gallery-image-${i + 1}.png`),
  ...Array.from({ length: 8 }, (_, i) => `new-gallery-${i + 1}.jpg`),
].map(img);
