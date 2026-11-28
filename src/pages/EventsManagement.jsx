import { Fragment, useState } from "react";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, { DetailText, DetailThumb, DetailTitle, PhotoGrid } from "@/components/sections/inner/DetailLayout";
import usePageMeta from "@/hooks/usePageMeta";
import { events } from "@/data/pages";
import { dayOutSidebar } from "@/data/sidebars";

// amegundi.com/events-management/
export default function EventsManagement() {
  usePageMeta({ title: "Events Management" });
  const [active, setActive] = useState(events.tabs[0].key);
  const tab = events.tabs.find((t) => t.key === active);

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={events.title} bg={events.banners} trail={[{ label: "Day Out Packages", path: "/one-day-outing-resorts-in-bangalore" }]} />
      <DetailLayout sidebar={dayOutSidebar("/events-management")}>
        <div className="bokking-tabs amg-tabs">
          <div className="tab-buttons">
            {events.tabs.map((t, i) => (
              <Fragment key={t.key}>
                {i > 0 && " "}
                <button type="button" className={`tab${active === t.key ? " active" : ""}`} onClick={() => setActive(t.key)}>
                  <i className={`fa-solid ${t.key === "photoshoot" ? "fa-camera" : "fa-champagne-glasses"}`} style={{ marginRight: 10 }} />
                  {t.label}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
        <DetailThumb src={tab.images[0]} alt={tab.label} />
        <DetailTitle>{tab.label}</DetailTitle>
        <DetailText paragraphs={[tab.text]} />
        <PhotoGrid images={tab.images.slice(1)} />
      </DetailLayout>
      <OfferSection
        title={
          <>
            book your next event <br /> at amegundi
          </>
        }
        amount={200}
        prefix=""
        caption="Guests – conference hall capacity"
        button={{ label: "enquire now", path: "/contact-us" }}
      />
      <Footer />
    </>
  );
}
