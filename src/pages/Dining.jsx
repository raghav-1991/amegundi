import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, { DetailText, DetailThumb, DetailTitle, PhotoGrid } from "@/components/sections/inner/DetailLayout";
import usePageMeta from "@/hooks/usePageMeta";
import { dining } from "@/data/pages";
import { dayOutSidebar } from "@/data/sidebars";

// amegundi.com/dining/
export default function Dining() {
  usePageMeta({ title: "Dining" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={dining.title} bg={dining.banners} />
      <DetailLayout sidebar={dayOutSidebar("/dining")}>
        <DetailThumb src={dining.banners[1]} alt="Dining at Amegundi Resort" />
        <DetailTitle>{dining.heading}</DetailTitle>
        <DetailText paragraphs={[dining.text]} />
        <div className="bokking-btn defult-btn" style={{ margin: "10px 0 30px" }}>
          <a href={dining.menuPdf} target="_blank" rel="noopener noreferrer" className="amg-shimmer">
            Download Menu <i className="fa-solid fa-file-arrow-down" />
          </a>
        </div>
        <PhotoGrid images={dining.banners} />
      </DetailLayout>
      <OfferSection />
      <Footer />
    </>
  );
}
