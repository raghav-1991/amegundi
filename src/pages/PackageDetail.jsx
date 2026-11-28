import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, { CheckList, DetailText, DetailThumb, DetailTitle, PhotoGrid, PriceBox } from "@/components/sections/inner/DetailLayout";
import FaqSection from "@/components/ui/FaqSection";
import usePageMeta from "@/hooks/usePageMeta";
import { faqs } from "@/data/faqs";
import { findPackage, indoorGames, outdoorGames, paidActivities, ropeGames, standardFacilities } from "@/data/packages";
import { dayOutSidebar } from "@/data/sidebars";

/** Platinum / Golden / Diamond package page. */
export default function PackageDetail({ slug }) {
  const pkg = findPackage(slug);
  usePageMeta({ title: `${pkg.title} Resort in Bangalore` });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb
        title={pkg.title}
        bg={pkg.images}
        trail={[{ label: "Day Out Packages", path: "/one-day-outing-resorts-in-bangalore" }]}
      />
      <DetailLayout sidebar={dayOutSidebar(pkg.path)}>
        <DetailThumb src={pkg.images[1]} alt={pkg.title} />
        <DetailTitle>{pkg.title}</DetailTitle>
        <DetailText paragraphs={[pkg.inclusions, pkg.dayOutText]} />
        <PriceBox price={`Rs.${pkg.price}/-`} details={["per head including tax", `Time: ${pkg.time}`]} />
        <DetailTitle variant="two">Information</DetailTitle>
        <CheckList items={[standardFacilities, indoorGames, outdoorGames, ropeGames]} />
        <DetailTitle variant="two">Paid Activities</DetailTitle>
        <CheckList items={paidActivities.map((a) => `${a.label} – ${a.price}`)} />
        <DetailTitle variant="three">Gallery</DetailTitle>
        <PhotoGrid images={pkg.gallery} />
        <FaqSection items={faqs.dayOut.slice(0, 8)} inline title="FAQs" />
      </DetailLayout>
      <OfferSection
        amount={pkg.price}
        caption={`${pkg.title} – per head including tax`}
        title={
          <>
            book the {pkg.title.toLowerCase()} <br /> at amegundi
          </>
        }
      />
      <Footer />
    </>
  );
}
