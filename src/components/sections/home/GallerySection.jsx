import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import NumberTicker from "@/components/ui/NumberTicker";
import SectionTitle from "@/components/ui/SectionTitle";
import { img, sized } from "@/data/site";
import LazyMount from "@/components/common/LazyMount";
import { openImagePopup } from "@/components/common/MediaPopup";

// three.js is large, so the 3D gallery (and its own "vendor-three" chunk) loads only with this section
const HangingGlassGallery = lazy(() => import("@/components/ui/HangingGlassGallery"));

// Resort photos for the glass panes (the lighter JPGs from the home gallery). Module-level so the
// array keeps its identity and the WebGL scene is built once.
const glassNames = [
  "new-gallery-1.jpg",
  "new-gallery-2.jpg",
  "new-gallery-3.jpg",
  "new-gallery-4.jpg",
  "new-gallery-5.jpg",
  "new-gallery-6.jpg",
  "new-gallery-7.jpg",
  "new-gallery-8.jpg",
  "gallery-image-15.png",
  "gallery-image-2.png",
];
// panes use the 960px copy as a texture; the popup shows the full-size photo
const glassImages = glassNames.map((name, i) => ({ src: sized(img(name), 960), alt: `Amegundi Resort photo ${i + 1}` }));
const popupImages = glassNames.map((name) => img(name));

const HEIGHT = "min(90svh, 820px)";

/** Template ".photography-sectoin" – "Checkout our gallery" with the hanging-glass 3D gallery. */
export default function GallerySection() {
  return (
    <div className="photography-sectoin">
      <div className="auto-container">
        <div className="row align-items-center pb-50">
          <div className="col-lg-9">
            <SectionTitle tag="GALLERY" line1="checkout our" line2="gallery" />
          </div>
          <div className="col-lg-3">
            <div className="counter-single-box">
              <div className="counter-title">
                <h2>
                  <NumberTicker value={18} />
                </h2>{" "}
                <h2>+</h2>
              </div>
              <div className="counter-des">
                <p>
                  adventure <br /> activities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 pl-0 pr-0">
            <LazyMount minHeight={HEIGHT} className="amg-glass-gallery">
            <Suspense fallback={<div className="amg-glass-gallery" style={{ height: HEIGHT }} />}>
              <HangingGlassGallery
                images={glassImages}
                eyebrow="Amegundi Resort · Kanakapura Road"
                title="Moments by the river."
                caption="Drag to explore, tap a photo to view it full size."
                breakable={false}
                onSelect={(i) => openImagePopup(popupImages, i)}
                height={HEIGHT}
                className="amg-glass-gallery"
              />
            </Suspense>
            </LazyMount>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="bokking-btn defult-btn amg-glass-gallery-cta" style={{ display: "inline-block" }}>
              <Link to="/gallery" className="amg-shimmer">
                view full gallery <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="galary-all-sp">
        <div className="galary-sp1">
          <img loading="lazy" decoding="async" src="/assets/images/main-home/gelary-sp1.png" alt="" />
        </div>
        <div className="galary-sp2">
          <img loading="lazy" decoding="async" src="/assets/images/main-home/gelary-sp2.png" alt="" />
        </div>
      </div>
    </div>
  );
}
