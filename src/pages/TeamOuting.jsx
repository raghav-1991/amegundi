import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import IntroSection from "@/components/sections/inner/IntroSection";
import ProcessSection from "@/components/sections/inner/ProcessSection";
import FacilitiesSection from "@/components/sections/home/FacilitiesSection";
import OfferSection from "@/components/sections/home/OfferSection";
import FaqSection from "@/components/ui/FaqSection";
import usePageMeta from "@/hooks/usePageMeta";
import { faqs } from "@/data/faqs";
import { teamOuting } from "@/data/pages";
import { teamBuildingGames } from "@/data/activities";
import { img } from "@/data/site";

const icons = ["events-and-celebration-facilities.svg", "kids-friendly-facilities.svg", "dining-facilities.svg"];

// amegundi.com/team-outing-resorts-in-bangalore/
export default function TeamOuting() {
  usePageMeta({ title: "Best Resorts in Bangalore for Team Outing" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title="Team Outing" bg={teamOuting.banners} trail={[{ label: "Day Out Packages", path: "/one-day-outing-resorts-in-bangalore" }]} />
      <IntroSection
        image={teamOuting.banners[1]}
        tag="TEAM OUTING"
        line1="Best Resorts in Bangalore"
        line2="for Team Outing"
        paragraphs={teamOuting.intro}
        points={[
          { icon: "fa-solid fa-people-roof", title: "Conference hall for up to 200 members" },
          { icon: "fa-solid fa-puzzle-piece", title: teamOuting.bannerTitle },
        ]}
        button={{ label: "Book Your Package Today", path: "/contact-us" }}
      />
      <FacilitiesSection
        tag="outings"
        line1="team outings"
        line2={
          <>
            for every <span className="section__style">group</span>
          </>
        }
        intro={teamOuting.bannerText}
        items={teamOuting.outings.map((o, i) => ({ ...o, icon: img(icons[i]) }))}
      />
      <ProcessSection tag="team building" line1="Team Building Activities:" line2="Enhancing Skills and Building Bonds" intro={teamOuting.gamesIntro} items={teamBuildingGames} />
      <FaqSection items={faqs.teamOuting} />
      <OfferSection
        title={teamOuting.cta}
        amount={200}
        prefix=""
        caption="Members – conference hall capacity"
        button={{ label: "Book Your Package Today", path: "/contact-us" }}
        image={img("corporate-team-outing.jpg")}
      />
      <Footer />
    </>
  );
}
