import { lazy } from "react";
import { Navigate } from "react-router-dom";
import { dayOutPackages } from "@/data/packages";
import { rooms } from "@/data/accommodation";

const Home = lazy(() => import("@/pages/Home"));
const DayOut = lazy(() => import("@/pages/DayOut"));
const PackageDetail = lazy(() => import("@/pages/PackageDetail"));
const TeamOuting = lazy(() => import("@/pages/TeamOuting"));
const EventsManagement = lazy(() => import("@/pages/EventsManagement"));
const SchoolPackages = lazy(() => import("@/pages/SchoolPackages"));
const RoomDetail = lazy(() => import("@/pages/RoomDetail"));
const Dining = lazy(() => import("@/pages/Dining"));
const AdventureGames = lazy(() => import("@/pages/AdventureGames"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const ContactUs = lazy(() => import("@/pages/ContactUs"));
const NotFound = lazy(() => import("@/pages/NotFound"));

/**
 * Route table – URLs are identical to amegundi.com (so existing links and SEO keep working).
 */
const routes = [
  { path: "/", element: <Home /> },
  { path: "/one-day-outing-resorts-in-bangalore", element: <DayOut /> },
  ...dayOutPackages.map((p) => ({ path: p.path, element: <PackageDetail slug={p.slug} key={p.slug} /> })),
  { path: "/team-outing-resorts-in-bangalore", element: <TeamOuting /> },
  { path: "/events-management", element: <EventsManagement /> },
  { path: "/school-packages", element: <SchoolPackages /> },
  ...rooms.map((r) => ({ path: r.path, element: <RoomDetail slug={r.slug} key={r.slug} /> })),
  { path: "/dining", element: <Dining /> },
  { path: "/adventure-resort-in-Bangalore", element: <AdventureGames /> },
  { path: "/adventure-resort-in-bangalore", element: <Navigate to="/adventure-resort-in-Bangalore" replace /> },
  { path: "/gallery", element: <Gallery /> },
  { path: "/contact-us", element: <ContactUs /> },
  { path: "*", element: <NotFound /> },
];

export default routes;
