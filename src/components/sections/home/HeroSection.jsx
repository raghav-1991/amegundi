import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { home } from "@/data/pages";
import { img, srcSet } from "@/data/site";

/**
 * Background video for this visitor: the 480p file on phones, 720p on wider screens, and none at all
 * (just the poster) with Data Saver on or on a 2G/3G connection.
 */
function pickHeroVideo() {
  const c = navigator.connection;
  if (c && (c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || ""))) return null;
  return window.matchMedia("(max-width: 767px)").matches ? home.heroVideoSmall : home.heroVideoLarge;
}

/** Template ".hero-section-1" with the Amegundi banner video playing behind it. */
export default function HeroSection() {
  // the poster paints first; the video starts streaming only once the page has loaded,
  // so it doesn't compete with the images for bandwidth
  const [video, setVideo] = useState(null);
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setVideo(pickHeroVideo()), 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section className="hero-section-1 d-flex align-items-center">
      <video
        className="amg-hero-video"
        src={video || undefined}
        poster={home.heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="amg-hero-overlay" aria-hidden="true" />
      <div className="auto-container">
        <div className="row align-items-center d-flex">
          <div className="col-lg-12">
            <div className="hero-wrapper">
              <div className="hero_content text-center">
                <span className="text-anime-3">Experience Nature’s Charm with</span>{" "}
                <h1 className="text-anime-3 typings" data-text="AMEGUNDI">
                  AMEGUNDI
                </h1>
              </div>{" "}
              <div className="hero-journey-box">
                <div className="hero-button">
                  <h2>
                    Amegundi Resort <br /> In Bangalore – beside the <br /> Arkavathi River
                  </h2>{" "}
                  <div className="hero-btn wow fadeInUp" data-wow-delay="0.4s">
                    <Link to="/one-day-outing-resorts-in-bangalore" className="amg-shimmer">
                      DAY OUT PACKAGES <ArrowIcon />
                    </Link>
                  </div>
                </div>
              </div>{" "}
              <div className="hero-thumb">
                <img
                  src={img("hero-home-traveller.png")}
                  srcSet={srcSet(img("hero-home-traveller.png"))}
                  sizes="(max-width: 1199px) 60vw, 731px"
                  alt="Happy traveller heading to Amegundi Resort"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="arrow-shape bounce-animate">
                <img src="/assets/images/main-home/arrow.png" alt="" />
              </div>
              <div className="hero__video__btn">
                <a href={home.heroVideo} className="popup-video" aria-label="Watch the Amegundi video">
                  <span className="play-now">
                    <i className="fa-solid fa-play" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
