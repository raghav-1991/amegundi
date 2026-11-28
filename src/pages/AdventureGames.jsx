import { Link } from "react-router-dom";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import IntroSection from "@/components/sections/inner/IntroSection";
import ActivitiesSection from "@/components/sections/home/ActivitiesSection";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, { CheckList, DetailText, DetailTitle, PriceBox } from "@/components/sections/inner/DetailLayout";
import FaqSection from "@/components/ui/FaqSection";
import usePageMeta from "@/hooks/usePageMeta";
import { faqs } from "@/data/faqs";
import { adventure } from "@/data/pages";
import { adventureInformation, importantInformation, paidActivitiesText } from "@/data/packages";
import { dayOutSidebar } from "@/data/sidebars";
import { img, srcSet } from "@/data/site";
import { rooms } from "@/data/accommodation";

const priceFor = (path) => rooms.find((r) => r.path === path)?.price;

// amegundi.com/adventure-resort-in-Bangalore/
export default function AdventureGames() {
  usePageMeta({ title: "Adventure Resort In Bangalore" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={adventure.bannerTitle} current="Adventure Games" bg={adventure.banners} />
      <IntroSection
        image={img("high-rope-course.png")}
        tag="ADVENTURE GAMES"
        line1="Experience Thrills at Our"
        line2="Adventure Resort in Bangalore"
        paragraphs={adventure.intro}
        points={[
          { icon: "fa-solid fa-shield-halved", title: "Trained marshals on hand" },
          { icon: "fa-solid fa-mountain", title: "High Ropes Challenge Course" },
        ]}
      />
      <IntroSection
        reverse
        image={img("zipline-2.png")}
        tag="ADVENTURE SPORTS"
        line1="Unleash the Fun with"
        line2="Adventure Sports in Bangalore"
        paragraphs={adventure.sports}
        points={[
          { icon: "fa-solid fa-ticket", title: adventure.priceText },
          { icon: "fa-regular fa-clock", title: adventure.time },
        ]}
        button={{ label: "book now", path: "/contact-us" }}
      />
      <ActivitiesSection tag="activities" line1="Check Out Our" line2="Adventurous Activities" intro={adventure.priceNote} />
      <DetailLayout sidebar={dayOutSidebar("/adventure-resort-in-Bangalore")}>
        <PriceBox price="Rs.1680/-" details={["per head including tax", adventure.time, adventure.priceNote]} />
        <DetailTitle variant="two">Important Information:</DetailTitle>
        <CheckList items={importantInformation} />
        <DetailTitle variant="two">Adventure Activities</DetailTitle>
        <CheckList items={adventureInformation} />
        <DetailText paragraphs={[paidActivitiesText]} />
        <DetailTitle variant="three">{adventure.packagesIntro}</DetailTitle>
        <div className="row">
          {adventure.packages.map((p) => (
            <div className="col-md-4" key={p.title}>
              <div className="destination-single-box mb-4" data-spotlight>
                <div className="destination-thumb">
                  <figure className="image-anime">
                    <Link to={p.path}>
                      <img loading="lazy" decoding="async" src={p.image} srcSet={srcSet(p.image)} sizes="(max-width: 767px) 175vw, 58vw" alt={p.title} />
                    </Link>
                  </figure>
                </div>
                <div className="destination-content">
                  <h1 style={{ fontSize: 22 }}>
                    <Link to={p.path}>{p.title}</Link>
                  </h1>{" "}
                  <p>Starting at Rs.{priceFor(p.path)?.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <FaqSection items={faqs.adventure} inline title="Adventure FAQs" />
      </DetailLayout>
      <OfferSection
        amount={1680}
        caption="Adventure package – per head including tax"
        title={
          <>
            ready for the <br /> high ropes?
          </>
        }
      />
      <Footer />
    </>
  );
}
