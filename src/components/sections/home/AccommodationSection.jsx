import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "@/components/ui/SectionTitle";
import CurvedLensCarousel from "@/components/ui/CurvedLensCarousel";
import { accommodationIntro, rooms } from "@/data/accommodation";
import { sized } from "@/data/site";

// Built once at module level: the carousel re-creates its WebGL textures whenever `slides` changes identity.
const slides = rooms.map((room) => ({
  kicker: `${room.occupancy} · Rs.${room.price.toLocaleString("en-IN")} ${room.priceUnit.replace("/", "").trim().toLowerCase()}`,
  title: room.title,
  caption: room.tagline,
  image: sized(room.card, 960),
  alt: room.title,
}));

/** Template ".destination-section": section title + curved-lens carousel of every stay. */
export default function AccommodationSection() {
  const [active, setActive] = useState(0);
  const room = rooms[active];

  return (
    <div className="destination-section">
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-xl-6">
            <SectionTitle tag="accommodation" line1="Comfortable Accommodations" line2="for Every Preference" />
          </div>
          <div className="col-xl-6">
            <p className="section-desc">{accommodationIntro.text}</p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <CurvedLensCarousel
              slides={slides}
              label="Accommodation"
              hint="Drag to explore"
              height="min(90svh, 860px)"
              autoplay={3000}
              background="transparent"
              ink="#ffffff"
              className="amg-lens-carousel"
              onChange={setActive}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="bokking-btn defult-btn amg-lens-cta" style={{ display: "inline-block" }}>
              <Link to={room.path} className="amg-shimmer">
                view {room.title} <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
