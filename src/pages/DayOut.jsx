import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import IntroSection from "@/components/sections/inner/IntroSection";
import PackagesSection from "@/components/sections/home/PackagesSection";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, { CheckList, DetailText, DetailThumb, DetailTitle, Highlights } from "@/components/sections/inner/DetailLayout";
import FaqSection from "@/components/ui/FaqSection";
import usePageMeta from "@/hooks/usePageMeta";
import { faqs } from "@/data/faqs";
import { dayOut } from "@/data/pages";
import { dayOutFacilities } from "@/data/activities";
import { adventureInformation, importantInformation, paidActivitiesText } from "@/data/packages";
import { dayOutSidebar } from "@/data/sidebars";
import { img } from "@/data/site";

// amegundi.com/one-day-outing-resorts-in-bangalore/
export default function DayOut() {
  usePageMeta({ title: "Day Outing Resorts In Kanakapura Road | One Day Outing Resorts In Bangalore" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={dayOut.title} current="Day Out Packages" bg={dayOut.banners} />
      <IntroSection
        image={img("day-out-platinum-package-2.png")}
        tag={dayOut.subtitle}
        line1="Why Amegundi is the top choice"
        line2="for one day outing"
        paragraphs={[dayOut.intro, dayOut.why]}
        points={[
          { icon: "fa-solid fa-person-swimming", title: "Swimming Pool & Mist Dance" },
          { icon: "fa-solid fa-people-group", title: "Family & Corporate Outings" },
        ]}
        button={{ label: "book a day out", path: "/contact-us" }}
      />
      <PackagesSection intro={dayOut.packagesIntro} />
      <DetailLayout sidebar={dayOutSidebar("/one-day-outing-resorts-in-bangalore")}>
        <DetailThumb src={img("day-out-diamond-package-2.png")} alt="Facilities and Activities" />
        <DetailTitle>{dayOut.facilitiesTitle}</DetailTitle>
        <DetailText paragraphs={[dayOut.facilitiesIntro]} />
        <Highlights items={dayOutFacilities} />
        <DetailTitle variant="two">Important Information:</DetailTitle>
        <CheckList items={importantInformation} />
        <DetailTitle variant="two">Adventure Activities</DetailTitle>
        <CheckList items={adventureInformation} />
        <DetailText paragraphs={[paidActivitiesText, dayOut.closing]} />
        <FaqSection items={faqs.dayOut} inline title="Day Outing FAQs" />
      </DetailLayout>
      <OfferSection />
      <Footer />
    </>
  );
}
