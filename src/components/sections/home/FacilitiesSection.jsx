import { lazy, Suspense } from "react";
import { Link, useNavigate } from "react-router-dom";
import SectionTitle from "@/components/ui/SectionTitle";
import { facilities } from "@/data/activities";
import { home } from "@/data/pages";
import LazyMount from "@/components/common/LazyMount";
import { srcSet } from "@/data/site";

// motion (drag + springs) loads only where the stacked layout is used
const CarouselStacked = lazy(() => import("@/components/ui/CarouselStacked"));

// Short tag on each card of the stacked carousel (home page)
const BADGES = {
  Dining: "Food",
  "Swimming Pool": "Leisure",
  "Events & Celebration": "Celebrate",
  "Free Wi-Fi": "Connected",
  "Car Parking": "Free",
  "Kids Friendly": "Family",
};

/**
 * Template ".feature-section" – "Our Facilities".
 * layout="boxes" (default): the template's feature boxes (Team Outing page).
 * layout="stacked": a draggable stacked card carousel (home page); tapping the front card opens its page.
 */
export default function FacilitiesSection({
  layout = "boxes",
  items = facilities,
  tag = "facilities",
  line1 = "Our",
  line2 = (
    <>
      resort <span className="section__style">facilities</span>
    </>
  ),
  intro = home.facilitiesIntro,
}) {
  const navigate = useNavigate();
  const slides = items.map((f) => ({ image: f.image, title: f.title, description: f.text, badge: BADGES[f.title] || "Facility" }));

  return (
    <div className="feature-section">
      <div className="auto-container">
        <div className="row align-items-end">
          <div className="col-lg-7">
            <SectionTitle className="pb-10" tag={tag} line1={line1} line2={line2} />
          </div>
          <div className="col-lg-5">
            <p className="section-desc">{intro}</p>
          </div>
        </div>
        {layout === "stacked" ? (
          <LazyMount className="amg-facilities-stack-fallback">
          <Suspense fallback={<div className="amg-facilities-stack-fallback" />}>
            <CarouselStacked
              slides={slides}
              label="Resort facilities"
              className="amg-facilities-stack"
              autoplay={3000}
              ctaLabel="View more"
              ctaColor="#339934"
              onSelect={(i) => items[i].path && navigate(items[i].path)}
            />
          </Suspense>
          </LazyMount>
        ) : (
        <div className="row">
          {items.map((f, i) => (
            <div className="col-lg-4 col-md-6" key={f.title}>
              <div className={`feature-single-box${i % 3 === 1 ? " center" : ""} mb-4`} data-spotlight>
                <div className="feature-icon">
                  <img loading="lazy" decoding="async" src={f.icon} alt="" />
                </div>
                <div className="feature-contnet">
                  <h2 className="feature-title">{f.path ? <Link to={f.path}>{f.title}</Link> : f.title}</h2>
                  <p>{f.text}</p>
                </div>
                <div className="feature-thumb">
                  <figure className="reveal image-anime">
                    <img src={f.image} srcSet={srcSet(f.image)} sizes="272px" alt={f.title} loading="lazy" decoding="async" />
                  </figure>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}
