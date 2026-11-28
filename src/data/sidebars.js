import { dayOutPackages, otherOffers } from "./packages";
import { rooms } from "./accommodation";
import { mainMenu } from "./site";

const dayOutMenu = mainMenu.find((m) => m.label === "Day Out Packages");
const accommodationMenu = mainMenu.find((m) => m.label === "Accommodation");

/** Sidebar for Day Out pages (packages, team outing, events, school, dining). */
export const dayOutSidebar = (currentPath) => ({
  title: "Day Out Packages",
  links: [{ label: "All Day Out Packages", path: dayOutMenu.path }, ...dayOutMenu.children],
  relatedTitle: "Other Packages",
  related: [
    ...dayOutPackages.map((p) => ({ title: p.title, path: p.path, image: p.images[0], meta: `Rs.${p.price}/- per head` })),
    ...otherOffers.map((o) => ({ title: o.title, path: o.path, image: o.image, meta: `Rs.${o.price}/- per head` })),
  ].filter((r) => r.path !== currentPath).slice(0, 4),
});

/** Sidebar for accommodation pages. */
export const roomsSidebar = (currentPath) => ({
  title: "Accommodation",
  links: accommodationMenu.children,
  relatedTitle: "Other Packages",
  related: rooms
    .filter((r) => r.path !== currentPath)
    .slice(0, 4)
    .map((r) => ({ title: r.title, path: r.path, image: r.card, meta: `Starting at Rs.${r.price.toLocaleString("en-IN")} ${r.priceUnit}` })),
});
