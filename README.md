# Amegundi Resort – React website

The Amegundi Resort website (https://www.amegundi.com/) rebuilt on the **Travelik** template
(React 19 + Vite + React Router). The content, menu and URLs come from the live site, and the
template's layout and styling are kept unchanged.

## Quick start

```bash
npm install
npm run dev               # http://localhost:5173
npm run build             # production build in dist/
```

### Images

The 195 images, icons, banner video and food-menu PDF come from https://www.amegundi.com and are
stored in `public/assets/images/amegundi/` (list: `scripts/amegundi-images.txt`). They are fetched
automatically, so you don't need a separate step:

1. `npm run dev` / `npm run build` first download any missing files (first run takes a minute).
2. While the dev server runs, a missing image is downloaded on first request and saved to that folder.
3. If a file still can't be downloaded, the page loads it directly from amegundi.com.

Run `npm run download-images` to download manually (`-- --force` re-downloads everything).
Copy the folder to your server with the build so the live site uses its own copies.

## Pages & menu (same structure and URLs as amegundi.com)

| Menu | Route |
|---|---|
| Home | `/` |
| Day Out Packages | `/one-day-outing-resorts-in-bangalore` |
| ├ Platinum / Golden / Diamond Package | `/platinum-package`, `/golden-package`, `/diamond-package` |
| ├ Team Outing | `/team-outing-resorts-in-bangalore` |
| ├ Event Management | `/events-management` |
| └ School Package | `/school-packages` |
| Accommodation | – |
| ├ AC Luxury Villa, Deluxe AC Rooms, Deluxe Quad Rooms | `/ac-luxury-villa`, `/deluxe-ac-rooms`, `/deluxe-quad-rooms` |
| ├ Standard Couple Rooms, Standard Quad Rooms | `/standard-couple-rooms`, `/standard-quad-rooms` |
| └ Non AC Wooden Cottage, Camping Tent, Eco Cottage | `/non-ac-wooden-cottage`, `/tent-camping-near-bangalore`, `/eco-cottage` |
| Dining | `/dining` |
| Adventure Games | `/adventure-resort-in-Bangalore` |
| Gallery | `/gallery` |
| Contact Us | `/contact-us` |

## Where to edit content

All text, prices and image lists live in `src/data/`:

| File | Contents |
|---|---|
| `site.js` | contact details, social links, **menu**, footer quick links, logo |
| `packages.js` | day out packages, prices, timings, paid activities, important information |
| `accommodation.js` | the 8 room / cottage / tent pages (text, prices, highlights, galleries) |
| `activities.js` | 18 adventure activities, facilities, team-building games |
| `faqs.js` | all FAQs (home, day out, team outing, adventure, each room) |
| `pages.js` | page copy for home, day out, team outing, events, school, dining, adventure |
| `gallery.js` | home + gallery page photos |

## Folder structure

```
src/
├── data/                  # all Amegundi content (see above)
├── pages/                 # Home, DayOut, PackageDetail, RoomDetail, TeamOuting, EventsManagement,
│                          # SchoolPackages, Dining, AdventureGames, Gallery, ContactUs, NotFound
├── components/
│   ├── layout/header|footer   # template header (Amegundi menu) and footer
│   ├── sections/home/     # template home sections filled with Amegundi content
│   ├── sections/inner/    # template inner layouts (intro, sidebar detail layout, process steps)
│   ├── ui/                # FAQ accordion, booking form, number ticker, background paths, WhatsApp button
│   └── common/            # breadcrumb banner (cross-fade), preloader, popup, scroll-to-top
├── utils/effects/         # Swiper, GSAP, WOW, tilt + modernEffects.js (21st.dev-style effects)
└── assets/css/            # template CSS (unchanged) + amegundi.css (all additions)
public/assets/images/amegundi/   # Amegundi images (downloaded by the script)
```

## Effects added (inspired by 21st.dev, no Tailwind)

These only add decoration layers; they don't restyle any template component.

| Effect | Where |
|---|---|
| Spotlight Card (cursor-following glow) | accommodation, package, activity, facility and contact cards |
| Shimmer Button (light sweep) | Book Now / CTA buttons |
| Animated glowing border (Glowing Search Bar) | booking bar on the home page |
| Background Paths (flowing SVG lines) | call-to-action band |
| Number Ticker | 18+ activities, prices, conference-hall capacity |
| Animated accordion | all FAQs |
| Banner cross-fade + hero video | inner-page banners (Amegundi's 3-image sliders), home hero video |
| Pulsing WhatsApp button | all pages |

All animations respect `prefers-reduced-motion`.

## Notes

- **Template placeholders:** the purchased Travelik package ships with grey placeholder photos for its
  section backgrounds and decorations. In `amegundi.css` they are replaced with Amegundi photos or theme
  colours, and placeholder-only decorations (plane, shapes) are not used.
- **Logo:** `logo.png` on amegundi.com has a solid white background, so the header uses the transparent
  `footer-logo.png` mark. Swap `site.logo` in `src/data/site.js` if you have a transparent wordmark.
- **Forms:** the home booking bar sends the enquiry to the resort's WhatsApp, and the contact form opens an
  email to resort@amegundi.com. Connect them to a backend (or Formspree) if you need submissions stored.
- **Header:** the 8-item menu fits on one line from 1200px. Below that the template's mobile menu is used,
  and the phone number shows from 1600px.
- **Hosting:** configure a fallback to `index.html` on your host so deep links work. For a sub-folder, set
  `base` in `vite.config.js` and `basename` on `<BrowserRouter>`.
