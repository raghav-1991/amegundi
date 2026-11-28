import { Link } from "react-router-dom";
import ArrowIcon from "@/components/ui/ArrowIcon";
import SectionTitle from "@/components/ui/SectionTitle";
import { home } from "@/data/pages";
import { img, srcSet } from "@/data/site";

/** Template ".about-section-one" – Amegundi welcome text. */
export default function AboutSection() {
  return (
    <div className="about-section-one">
      <div className="auto-container">
        <div className="row">
          <div className="col-xl-6">
            <div className="about-thumb wow fadeInUp">
              <figure className="reveal image-anime">
                <img loading="lazy" decoding="async" src={img("gallery-home-3.png")} srcSet={srcSet(img("gallery-home-3.png"))} sizes="(max-width: 991px) 100vw, 1000px" alt="Amegundi Resort" />
              </figure>{" "}
              <figure className="reveal image-anime about-img2">
                <img loading="lazy" decoding="async" src={img("gallery-home-2.png")} srcSet={srcSet(img("gallery-home-2.png"))} sizes="(max-width: 991px) 100vw, 1000px" alt="Amegundi Resort" />
              </figure>
            </div>
          </div>
          <div className="col-xl-6 wow fade-up">
            <div className="about-content">
              <SectionTitle tag="WELCOME TO AMEGUNDI" line1="a hidden gem among" line2="the resorts in Bangalore">
                {" "}
                <p className="section-desc">{home.intro[0]}</p>
              </SectionTitle>{" "}
              <div className="about-icon-box wow fadeInUp" data-wow-delay="0.5s">
                <div className="about-icon">
                  <i className="fa-solid fa-person-hiking" style={{ color: "#339934", fontSize: 30 }} />
                </div>
                <div className="about-icon-box-content">
                  <h1>Team Outings &amp; Adventure</h1>{" "}
                  <p>{home.activitiesIntro.replace(" Some of our popular activities include:", "")}</p>
                </div>
              </div>{" "}
              <div className="about-icon-box bx2 wow fadeInUp" data-wow-delay="0.5s">
                <div className="about-icon">
                  <i className="fa-solid fa-route" style={{ color: "#339934", fontSize: 30 }} />
                </div>
                <div className="about-icon-box-content">
                  <h1>Best Resort in Kanakapura Road</h1>{" "}
                  <p>
                    We can help you plan your travel and your itinerary and also make your travel arrangements at a
                    reasonable price.
                  </p>
                </div>
              </div>{" "}
              <div className="about-btn wow fadeInUp" data-wow-delay="0.6s">
                <Link to="/one-day-outing-resorts-in-bangalore" className="amg-shimmer">
                  explore day out
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
