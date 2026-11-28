import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import OfferSection from "@/components/sections/home/OfferSection";
import SectionTitle from "@/components/ui/SectionTitle";
import usePageMeta from "@/hooks/usePageMeta";
import { galleryPage } from "@/data/gallery";
import { galleryBanner } from "@/data/pages";
import { srcSet } from "@/data/site";

// Template ".gallery-area" pattern: column 1 = 2 wide, column 2 = 1 tall, column 3 = 2 wide
const groups = [];
for (let i = 0; i < galleryPage.length; i += 5) groups.push(galleryPage.slice(i, i + 5));

function Thumb({ src, tall, delay }) {
  return (
    <div className="gallery__thumb__box wow fadeInUp" data-wow-delay={delay}>
      <div className={`gallery__thumb ${tall ? "ratio-tall" : "ratio-wide"}`}>
        <a className="popup-image" href={src}>
          <figure className="reveal image-anime">
            <img src={src} srcSet={tall ? undefined : srcSet(src)} sizes={tall ? undefined : "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"} alt="Amegundi Resort gallery" loading="lazy" decoding="async" />
          </figure>
        </a>
      </div>
    </div>
  );
}

// amegundi.com/gallery/
export default function Gallery() {
  usePageMeta({ title: "Gallery" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title="Gallery" bg={galleryBanner} />
      <div className="gallery-area">
        <div className="auto-container">
          <div className="row pb-50">
            <div className="col-lg-12">
              <SectionTitle tag="gallery" line1="checkout our" line2="gallery" center />
            </div>
          </div>
          {groups.map((g, gi) => (
            <div className="row" key={gi}>
              <div className="col-lg-4 col-md-6">
                {g[0] && <Thumb src={g[0]} />}
                {g[1] && <Thumb src={g[1]} delay="300ms" />}
              </div>
              <div className="col-lg-4 col-md-6">{g[2] && <Thumb src={g[2]} tall delay="600ms" />}</div>
              <div className="col-lg-4 col-md-6">
                {g[3] && <Thumb src={g[3]} delay="800ms" />}
                {g[4] && <Thumb src={g[4]} delay="900ms" />}
              </div>
            </div>
          ))}
        </div>
      </div>
      <OfferSection />
      <Footer />
    </>
  );
}
