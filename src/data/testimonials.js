/**
 * Home page "What our guests say" (testimonial globe) – real Google reviews of Amegundi Resort.
 *
 * Quotes are the guests' own words, shortened to fit the card ("…" marks skipped text; spelling as
 * written). To add a review: name as the guest shows it on Google, their star rating, 1–2 sentences,
 * and the trip type as `role` if Google shows one. If you ever add placeholder entries, mark them
 * `sample: true` – the section then says "Sample reviews" so they can't pass for genuine ones.
 *
 * Pins: on the reviewer's home city when it's known, otherwise on the resort (RESORT below).
 * Portraits: AVATAR.male / AVATAR.female – never a real reviewer's photo.
 */

/** Amegundi Resort, Kanakapura Road. */
export const RESORT = { city: "Amegundi Resort", country: "IN", lat: 12.55, lng: 77.42 };

/** Illustrated avatars (not real guests' photos). Pick the one that suits each reviewer. */
export const AVATAR = {
  male: "/assets/images/amegundi/avatar-male.webp",
  female: "/assets/images/amegundi/avatar-female.webp",
};

export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/search/?api=1&query=Amegundi+Resort+Kanakapura";

/**
 * Reviews without a home city sit around the resort: three spots in a small triangle centred on it
 * (two reviews each), so three avatars show on the globe at once instead of one stack.
 * SPREAD is in degrees – about one pin-width apart on the globe.
 */
const SPOTS = 3;
const SPREAD = 15;
const atResort = (i) => {
  const a = Math.PI / 2 + ((i % SPOTS) / SPOTS) * Math.PI * 2;
  return { city: RESORT.city, country: RESORT.country, lat: RESORT.lat + Math.sin(a) * SPREAD, lng: RESORT.lng + Math.cos(a) * SPREAD };
};

const reviews = [
  {
    id: "mahesh-gowda",
    quote: "The location was beautiful, the rooms were clean and comfortable… The staff were very friendly, welcoming, and helpful throughout our stay.",
    name: "Mahesh Gowda",
    role: "Google review",
    image: AVATAR.male,
    rating: 5,
  },
  {
    id: "shankar-ips",
    quote: "Actually, we planned for one day, but because of their hospitality, we extended for one more day.",
    name: "Shankar IPS",
    role: "Holiday · Friends",
    image: AVATAR.male,
    rating: 5,
  },
  {
    id: "alfred-marion",
    quote: "A wonderful place to spend quality time with family. The kids absolutely loved the place, making it a great destination for a family getaway.",
    name: "Alfred Marion",
    role: "Holiday · Family",
    image: AVATAR.male,
    rating: 5,
  },
  {
    id: "priyanka-g-n",
    quote: "The food was delicious, the environment was peaceful and beautiful, and the outdoor games were really enjoyable.",
    name: "Priyanka G N",
    role: "Google review",
    image: AVATAR.female,
    rating: 5,
  },
  {
    id: "ranjith-kumar-r",
    quote: "Great place for a family day outing.. The adventure activities are awesome… as it is challenging and entertaining.",
    name: "Ranjith Kumar R",
    role: "Family",
    image: AVATAR.male,
    rating: 5,
  },
  {
    id: "aishwarya-p-r",
    quote: "Really loved the support from the staffs who guided me throughout to complete the tasks... Loved the experience.",
    name: "Aishwarya P. R",
    role: "Google review",
    image: AVATAR.female,
    rating: 5,
  },
];

export const testimonials = reviews.map((r, i) => ({ ...atResort(i), ...r }));
