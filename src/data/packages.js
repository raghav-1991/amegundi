import { img } from "./site";

/* Lines shared by the package pages on amegundi.com */
export const standardFacilities = "Standard Facilities of The Amegundi Resort – Kids Play Area, Swimming Pool, Mist Dance Live DJ(45 mins).";
export const standardFacilitiesNight =
  "Standard Facilities of The Amegundi Resort – Kids Play Area, Swimming Pool, Mist Dance Live DJ(45 mins) & Campfire.";
export const indoorGames = "Indoor Games – Table Tennis, Carom, Chess, Mini Golf.";
export const outdoorGames = "Outdoor Games – Volleyball, Cricket, Basketball, Football, Badminton.";
export const ropeGames = "6 Adventure Rope Games – Slack Line, Bamboo Walk, Burma Bridge, Multi-vein, Zig Zag Walk & Burma Loop.";

export const paidActivities = [
  { label: "Zipline (100 MTRS)", price: "100/-" },
  { label: "Target shooting (5 Bullets)", price: "100/-" },
  { label: "Archery (5 Arrows)", price: "50/-" },
  { label: "Water Zorbing", price: "100/-" },
  { label: "Sky Cycling", price: "150/-" },
  { label: "360 Degree Cycling", price: "100/-" },
];

export const paidActivitiesText =
  "For those seeking extra excitement, we offer additional paid activities such as Zipline (100 MTRS) for Rs. 100/-, Target Shooting (5 bullets) for Rs. 100/-, Archery (5 arrows) for Rs. 50/-, Water Zorbing for Rs. 100/-, Sky Cycling for Rs. 150/-, and 360 Degree Cycling for Rs. 100/-.";

/** "Important Information" list (Day Out & Adventure Games pages) */
export const importantInformation = [
  "The consumption of outside beverages and food items is strictly prohibited.",
  "Guests must wear nylon or polyester clothing while using the pool.",
  "Standard Amenities: Swimming pool, Rain Dance area, Indoor and Outdoor Games (Equipment Provided)",
];
export const adventureInformation = [
  "7 rope games and archery are included in the package and other 5 adventure games are available for an additional fee.",
  "PA System (including speaker and microphone) with one handheld microphone is available at ₹3000 per hour.",
  "Team Building Activities cost ₹300 per person (Group size must be a minimum of 50 people, duration: 90 minutes, below 30 member package cost: 15k ).",
  "Campfire and Trekking facilities are subject to availability based on weather conditions.",
  "Children below 5 years old receive complimentary access but are not permitted to participate in activities.",
  "Children between 5 and 10 years old are charged 60% of the adult price.",
  "Children 10 years old and above are charged the full adult price.",
];

const packageGallery = [
  ["gallery-carousel12.jpg", "Adventure Games"],
  ["gallery-carousel13.jpg", "Adventure Games"],
  ["gallery-carousel1.jpg", "Swimming Pool"],
  ["gallery-carousel3.jpg", "Adventure Games"],
  ["gallery-carousel5.jpg", "Pathway"],
  ["gallery-carousel6.jpg", "Pathway"],
  ["gallery_rev_carousel4.png", "Swimming Pool"],
  ["gallery-carousel7.jpg", "Adventure Games"],
];

const g = (names) => names.map((n) => (Array.isArray(n) ? { src: img(n[0]), alt: n[1] } : { src: img(n), alt: "Amegundi Resort" }));

/** Day Out packages */
export const dayOutPackages = [
  {
    slug: "platinum-package",
    path: "/platinum-package",
    title: "Platinum Package",
    label: "PLATINUM PACKAGE",
    price: 1625,
    priceText: "Rs.1625/- per head including tax",
    time: "9am to 6pm",
    timeLong: "9 am to 6 pm",
    meals: "Welcome Drink, Breakfast, Lunch, Hi-Tea",
    images: ["day-out-platinum-package-1.png", "day-out-platinum-package-2.png", "day-out-platinum-package-3.png"].map(img),
    homeText:
      "Enjoy a welcome drink, breakfast, lunch, and hi-tea. Participate in six adventure rope games and use our resort’s standard facilities. Price: Rs. 1625/- per head including tax. Time: 9 am to 6 pm.",
    dayOutText:
      "Kickstart your day with a refreshing welcome drink, followed by a sumptuous breakfast, lunch, and hi-tea. Enjoy six exciting rope adventure games, and take advantage of the resort’s standard facilities. All this for just Rs. 1625/- per head, including tax. Available from 9am to 6pm.",
    inclusions: "Welcome Drink, Breakfast, Lunch, Hi-Tea. 6 Adventure Rope Games. Use of Standard Facilities of The Resort.",
    gallery: g([
      "gallery_rev_carousel38.png",
      "gallery-carousel16.jpg",
      "gallery_rev_carousel39.png",
      "gallery-carousel15.jpg",
      "gallery_rev_carousel13.png",
      "gallery-carousel17.jpg",
      "gallery_rev_carousel15.png",
      "gallery_rev_carousel17.png",
      ...packageGallery,
    ]),
  },
  {
    slug: "golden-package",
    path: "/golden-package",
    title: "Golden Package",
    label: "GOLDEN PACKAGE",
    price: 1500,
    priceText: "Rs.1500/- per head including tax",
    time: "11am to 6pm",
    timeLong: "11 am to 6 pm",
    meals: "Welcome Drink, Lunch, Hi-Tea",
    images: ["day-out-golden-package-1.png", "day-out-golden-package-2.png", "day-out-golden-package-3.png"].map(img),
    homeText:
      "Includes a welcome drink, lunch, and hi-tea. Participate in six adventure rope games and use our resort’s standard facilities. Price: Rs. 1500/- per head including tax. Time: 11 am to 6 pm.",
    dayOutText:
      "This package includes a welcome drink, lunch, and hi-tea, along with six thrilling rope adventure games. Enjoy the resort’s amenities for Rs. 1500/- per head, including tax. Available from 11am to 6pm.",
    inclusions: "Welcome Drink, Lunch, Hi-Tea. 6 Adventure Rope Games, One Time Per Person. Use of Standard Facilities of The Resort.",
    gallery: g([
      "gallery_rev_carousel26.png",
      "gallery_rev_carousel27.png",
      "gallery-carousel9.jpg",
      "gallery_rev_carousel28.png",
      "gallery_rev_carousel29.png",
      "gallery-carousel14.jpg",
      "gallery-carousel15.jpg",
      "gallery_rev_carousel30.png",
      ...packageGallery,
    ]),
  },
  {
    slug: "diamond-package",
    path: "/diamond-package",
    title: "Diamond Package",
    label: "DIAMOND PACKAGE",
    price: 2000,
    priceText: "Rs.2000/- per head including tax",
    time: "9am to 9pm",
    timeLong: "9 am to 9 pm",
    meals: "Welcome Drink, Breakfast, Lunch, Hi-Tea, Dinner",
    images: ["day-out-diamond-package-1.png", "day-out-diamond-package-2.png", "day-out-diamond-package-3.png"].map(img),
    homeText:
      "This package offers a welcome drink, breakfast, lunch, hi-tea, and dinner. Participate in six adventure rope games and use our resort’s standard facilities. Price: Rs. 2000/- per head including tax. Time: 9 am to 9 pm.",
    dayOutText:
      "Experience the ultimate day out with a welcome drink, breakfast, lunch, hi-tea, and dinner. Participate in six adventure rope games and enjoy the resort’s facilities for Rs. 2000/- per head, including tax. Available from 9am to 9pm.",
    inclusions:
      "Welcome Drink, Breakfast, Lunch, Hi-Tea, Dinner. 6 Adventure Rope Games, One Time Per Person. Use of Standard Facilities of The Resort.",
    gallery: g([
      "gallery_rev_carousel20.png",
      "gallery_rev_carousel21.png",
      "gallery-carousel8.jpg",
      "gallery-carousel9.jpg",
      "gallery_rev_carousel22.png",
      "gallery_rev_carousel23.png",
      "gallery_rev_carousel24.png",
      "gallery-carousel10.jpg",
      "gallery_rev_carousel25.png",
      ...packageGallery,
    ]),
  },
];

/** Other per-head offers shown in the home "packages" slider */
export const otherOffers = [
  {
    path: "/adventure-resort-in-Bangalore",
    title: "Adventure Games",
    label: "ADVENTURE",
    price: 1680,
    priceUnit: "/ Per Head",
    time: "9:00 am to 6:00 pm",
    image: img("high-rope-course.png"),
    info: "6 Adventure Games are complimentary",
  },
  {
    path: "/tent-camping-near-bangalore",
    title: "Camping Tent",
    label: "NIGHT STAY",
    price: 2520,
    priceUnit: "/ Per Head",
    time: "Check-in 2:00 pm",
    image: img("camping-tent-banner1.png"),
    info: "Each tent accommodates up to 2 people",
  },
  {
    path: "/eco-cottage",
    title: "Eco Cottage",
    label: "NIGHT STAY",
    price: 2800,
    priceUnit: "/ Per Head",
    time: "Check-in 2:00 pm",
    image: img("eco-cottage-banner-1.png"),
    info: "Breakfast, Lunch, Hi-Tea & Dinner",
  },
];

export const findPackage = (slug) => dayOutPackages.find((p) => p.slug === slug);
