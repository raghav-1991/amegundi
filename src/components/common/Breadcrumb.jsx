import { Fragment } from "react";
import { Link } from "react-router-dom";
import { img, sized } from "@/data/site";

const DEFAULT_BG = img("gallery-banner2.png");

/**
 * Inner-page banner (template ".breadcumb-section").
 * `bg` can be one image or a list – a list cross-fades like the banner sliders on amegundi.com.
 *
 * <Breadcrumb title="Dining" bg={[...]} trail={[{ label: "Day Out Packages", path: "/..." }]} />
 */
export default function Breadcrumb({ title, current = title, className = "", bg = DEFAULT_BG, trail = [], children }) {
  // phones and tablets get the 960px copy of each banner photo (the full 1600px file on wider screens)
  const narrow = typeof window !== "undefined" && window.matchMedia("(max-width: 991px)").matches;
  const images = (Array.isArray(bg) ? bg : [bg]).map((u) => (narrow ? sized(u, 960) : u));
  const classes = ["breadcumb-section", className, "d-flex", "align-items-center"].filter(Boolean).join(" ");
  const duration = images.length * 6;

  return (
    <div className={classes} style={{ backgroundImage: `url(${images[0]})` }}>
      {images.length > 1 && (
        <div className="amg-bc-slides" aria-hidden="true">
          {images.map((src, i) => (
            <span
              key={src}
              style={{ backgroundImage: `url(${src})`, animationDuration: `${duration}s`, animationDelay: `${i * 6}s` }}
            />
          ))}
        </div>
      )}
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="breadcumb-content text-center">
              <h1>{title}</h1>{" "}
              <ul className="breadcumb-item">
                <li>
                  <Link to="/">
                    <i className="fa-solid fa-house" /> Home
                  </Link>
                </li>
                {trail.map((t) => (
                  <Fragment key={t.label}>
                    {" "}
                    <li>
                      <i className="fa-solid fa-arrow-right-long" />
                      {t.path ? <Link to={t.path}>{t.label}</Link> : t.label}
                    </li>
                  </Fragment>
                ))}{" "}
                <li>
                  <i className="fa-solid fa-arrow-right-long" />
                  {current}
                </li>
              </ul>
            </div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
