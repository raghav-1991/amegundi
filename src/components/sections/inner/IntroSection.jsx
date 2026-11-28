import { Link } from "react-router-dom";
import ArrowIcon from "@/components/ui/ArrowIcon";
import SectionTitle from "@/components/ui/SectionTitle";
import { srcSet } from "@/data/site";

/**
 * Template ".about-section-one.style_two" – used as the intro block of inner pages.
 * points: [{ icon: "fa-solid fa-…", title }]
 */
export default function IntroSection({ image, tag, line1, line2, paragraphs = [], points = [], button, reverse = false }) {
  const text = (
    <div className="col-xl-6">
      <div className="about-content">
        <SectionTitle tag={tag} line1={line1} line2={line2}>
          {paragraphs.map((p) => (
            <p className="section-desc" key={p.slice(0, 40)}>
              {p}
            </p>
          ))}
        </SectionTitle>
        {points.length > 0 && (
          <div className="about-main-warpper">
            {points.map((pt) => (
              <div className="about-icon-box wow fadeInUp" data-wow-delay="0.5s" key={pt.title}>
                <div className="about-icon">
                  <i className={pt.icon} style={{ color: "#339934", fontSize: 28 }} />
                </div>
                <div className="about-icon-box-content">
                  <h1>{pt.title}</h1>
                </div>
              </div>
            ))}
          </div>
        )}
        {button && (
          <div className="about-btn wow fadeInUp" data-wow-delay="0.6s">
            <Link to={button.path} className="amg-shimmer">
              {button.label}
              <ArrowIcon />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
  const picture = (
    <div className="col-xl-6">
      <div className="about-thumb scale-up-img">
        <figure>
          <img loading="lazy" decoding="async" className="scale-up amg-cover" src={image} srcSet={srcSet(image)} sizes="(max-width: 991px) 100vw, 50vw" alt={typeof line1 === "string" ? line1 : "Amegundi Resort"} />
        </figure>
      </div>
    </div>
  );

  return (
    <div className="about-section-one style_two">
      <div className="auto-container">
        <div className="row align-items-center">
          {reverse ? (
            <>
              {text}
              {picture}
            </>
          ) : (
            <>
              {picture}
              {text}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
