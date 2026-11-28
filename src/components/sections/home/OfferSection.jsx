import { Link } from "react-router-dom";
import ArrowIcon from "@/components/ui/ArrowIcon";
import BackgroundPaths from "@/components/ui/BackgroundPaths";
import NumberTicker from "@/components/ui/NumberTicker";
import { img, srcSet } from "@/data/site";

/**
 * Template ".travelling-offer-section" call-to-action band (with 21st.dev-style Background Paths).
 * variant "style__two" = the inner-page version.
 */
export default function OfferSection({
  variant = "",
  title = (
    <>
      book your next escape <br /> with amegundi
    </>
  ),
  amount = 1500,
  prefix = "Rs.",
  caption = "Day Out Packages starting per head",
  button = { label: "book now", path: "/contact-us" },
  image = img("gallery-image-6.png"),
}) {
  return (
    <div className={`travelling-offer-section ${variant}`.trim()}>
      <BackgroundPaths />
      <div className="auto-container">
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-6">
            <div className="travelling-title">
              <h2>{title}</h2>
            </div>
          </div>
          <div className="col-lg-5 col-md-6">
            <div className="travelling-offer">
              {/* frosted panel keeps the price readable where it overlaps the photo (amegundi.css §15) */}
              <div className="amg-offer-panel">
                <h1>
                  {prefix}
                  <NumberTicker value={amount} />
                </h1>{" "}
                <p>{caption}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="bokking-btn defult-btn">
              <Link to={button.path} className="amg-shimmer">
                {button.label}
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>{" "}
      {image && (
        <figure className="reveal travelling-img">
          <img loading="lazy" decoding="async" src={image} srcSet={srcSet(image)} sizes="440px" alt="Amegundi Resort" />
        </figure>
      )}
    </div>
  );
}
