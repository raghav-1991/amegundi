/**
 * Amegundi Resort – global site data (contact details, menu, footer).
 * Content taken from https://www.amegundi.com/
 */

import webp from "./webp-manifest.json";
import webpSizes from "./webp-sizes.json";

/** All Amegundi images live in /public/assets/images/amegundi/ (see scripts/download-images.mjs). */
export const IMG = "/assets/images/amegundi/";
/**
 * URL of an Amegundi image. Photos converted by `npm run optimize-media` (listed in
 * webp-manifest.json) are served as their much smaller .webp; anything else as named.
 */
export const img = (name) => `${IMG}${webp[name] ?? name}`;
/** The original (PNG/JPG) name of a converted image – used by the image fallback. */
export const originalOf = (webpName) => Object.keys(webp).find((k) => webp[k] === webpName);

const variantsOf = (url) => {
  if (typeof url !== "string" || !url.startsWith(IMG) || !url.endsWith(".webp")) return null;
  const name = url.slice(IMG.length);
  return webpSizes[name] ? { base: url.slice(0, -5), ...webpSizes[name] } : null;
};
/**
 * srcset for an img() URL – lets the browser download the 480/960px copy instead of the full image
 * when the picture is shown small. Pair it with a `sizes` attribute. Undefined when there are no copies.
 */
export const srcSet = (url) => {
  const v = variantsOf(url);
  return v ? [...v.widths.map((w) => `${v.base}-${w}.webp ${w}w`), `${url} ${v.full}w`].join(", ") : undefined;
};
/** The smallest copy of an img() URL at least `width` px wide (for WebGL textures and CSS backgrounds). */
export const sized = (url, width) => {
  const v = variantsOf(url);
  const w = v?.widths.find((x) => x >= width);
  return w ? `${v.base}-${w}.webp` : url;
};

export const site = {
  name: "Amegundi Resort",
  shortName: "Amegundi",
  tagline: "Resorts in Kanakapura Road | Resorts in Bangalore",
  unit: "AMEGUNDI RESORT (A UNIT OF INSPIRE ECO TOURISM)",
  address: "Amegundi Resort, 117/3, Keralalusandra, Kanakapura, Bengaluru, Karnataka 562117",
  addressShort: ["117/3, Keralalusandra, Kanakapura,", "Bengaluru, Karnataka 562117"],
  phone: "+91 98809 09917",
  phoneHref: "tel:+919880909917",
  phone2: "+91 89291 00666",
  phone2Href: "tel:+918929100666",
  email: "resort@amegundi.com",
  emailHref: "mailto:resort@amegundi.com",
  whatsapp: "https://api.whatsapp.com/send?phone=919880909917",
  whatsappNumber: "919880909917",
  bookingLogin: "#", // TODO: real booking login URL
  mapEmbed:
    "https://maps.google.com/maps?q=Amegundi%20Resort%2C%20Keralalusandra%2C%20Kanakapura&t=&z=13&ie=UTF8&iwloc=&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Amegundi+Resort+Keralalusandra+Kanakapura",
  social: [
    { label: "Facebook", icon: "fa-brands fa-facebook-f", href: "https://www.facebook.com/AmegundiresortKanakapura" },
    { label: "YouTube", icon: "fa-brands fa-youtube", href: "https://www.youtube.com/channel/UCmZMoy_tg7SslGDwsG7Me2Q" },
    { label: "Instagram", icon: "fa-brands fa-instagram", href: "https://www.instagram.com/amegundiresort/" },
  ],
  about: [
    "Amegundi Resort is situated Near Kanakapura Road. One of the best resorts in Kanakapura Road. Our cottages and rooms provide the perfect stage for unforgettable moments that are distinctly yours.",
    "Amegundi Resorts operates as a part of INSPIRE ECO TOURISM owned by KERALALUSANDRA SRINIVASA GOWDA VIJAY KUMAR and is registered under GST No: 29AZXPK2347L3ZG",
  ],
  gst: "29AZXPK2347L3ZG",
  credit: { label: "Religh Technologies.", href: "https://www.relightechnologies.com/" },
  /** logo.png on amegundi.com has a solid white background; the transparent mark suits the template's dark header. */
  logo: img("footer-logo.png"),
  logoLight: img("logo.png"),
  footerLogo: img("footer-logo.png"),
  favicon: img("cropped-Favicon-32x32.png"),
  whatsappIcon: img("whatsapp.png"),
};

/** Exact menu structure of amegundi.com */
export const mainMenu = [
  { label: "Home", path: "/" },
  {
    label: "Day Out Packages",
    path: "/one-day-outing-resorts-in-bangalore",
    children: [
      { label: "Platinum Package", path: "/platinum-package" },
      { label: "Golden Package", path: "/golden-package" },
      { label: "Diamond Package", path: "/diamond-package" },
      { label: "Team Outing", path: "/team-outing-resorts-in-bangalore" },
      { label: "Event Management", path: "/events-management" },
      { label: "School Package", path: "/school-packages" },
    ],
  },
  {
    label: "Accommodation",
    children: [
      { label: "AC Luxury Villa", path: "/ac-luxury-villa" },
      { label: "Deluxe AC Rooms", path: "/deluxe-ac-rooms" },
      { label: "Deluxe Quad Rooms", path: "/deluxe-quad-rooms" },
      { label: "Standard Couple Rooms", path: "/standard-couple-rooms" },
      { label: "Standard Quad Rooms", path: "/standard-quad-rooms" },
      { label: "Non AC Wooden Cottage", path: "/non-ac-wooden-cottage" },
      { label: "Camping Tent", path: "/tent-camping-near-bangalore" },
      { label: "Eco Cottage", path: "/eco-cottage" },
    ],
  },
  { label: "Dining", path: "/dining" },
  { label: "Adventure Games", path: "/adventure-resort-in-Bangalore" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact-us" },
];

export const quickLinks = [
  { label: "Day Out", path: "/one-day-outing-resorts-in-bangalore" },
  { label: "Event Management", path: "/events-management" },
  { label: "Dining", path: "/dining" },
  { label: "Adventure Games", path: "/adventure-resort-in-Bangalore" },
  { label: "Gallery", path: "/gallery" },
];
