import { Link, NavLink } from "react-router-dom";
import { site, srcSet } from "@/data/site";

const TAGS = [
  { label: "Day Out", path: "/one-day-outing-resorts-in-bangalore" },
  { label: "Team Outing", path: "/team-outing-resorts-in-bangalore" },
  { label: "Adventure", path: "/adventure-resort-in-Bangalore" },
  { label: "Camping", path: "/tent-camping-near-bangalore" },
  { label: "Night Stay", path: "/ac-luxury-villa" },
  { label: "Events", path: "/events-management" },
  { label: "Dining", path: "/dining" },
  { label: "Gallery", path: "/gallery" },
];

/**
 * Template ".blog-list" details layout (sidebar + content), used for packages,
 * rooms, dining and school pages.
 *
 * sidebar = { title, links: [{label, path}], related: [{title, path, image, meta}], relatedTitle }
 */
export default function DetailLayout({ sidebar, children }) {
  return (
    <div className="blog-list">
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-4">
            {sidebar?.links && (
              <div className="hotelio-category-box two">
                <h3 className="category-title">{sidebar.title}</h3>
                <ul className="hotelio-service">
                  {sidebar.links.map((l) => (
                    <li key={l.path}>
                      <NavLink to={l.path}>
                        <i className="fa-solid fa-angles-right" />
                        {l.label}
                        <span>
                          <i className="fa-solid fa-arrow-right-long" />
                        </span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sidebar?.related?.length > 0 && (
              <div className="hotelio-category-box">
                <h1 className="category-title">{sidebar.relatedTitle || "Other Packages"}</h1>
                {sidebar.related.map((r, i) => (
                  <div
                    className={`hotelio-category-items d-flex${i === sidebar.related.length - 1 ? " upp" : ""}`}
                    key={r.path}
                  >
                    <div className="post-thumb">
                      <Link className="image-anime" to={r.path}>
                        <img loading="lazy" decoding="async" src={r.image} srcSet={srcSet(r.image)} sizes="140px" alt={r.title} />
                      </Link>
                    </div>
                    <div className="category-content">
                      <h2>
                        <Link to={r.path}>{r.title}</Link>
                      </h2>
                      <h3>{r.meta}</h3>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="hotelio-category-box two">
              <h3 className="category-title">Need Help?</h3>
              <ul className="hotelio-service">
                <li>
                  <a href={site.phoneHref}>
                    <i className="fa-solid fa-phone" />
                    {site.phone}
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </a>
                </li>
                <li>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-whatsapp" />
                    WhatsApp Us
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </a>
                </li>
                <li>
                  <a href={site.emailHref}>
                    <i className="fa-regular fa-envelope" />
                    {site.email}
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </a>
                </li>
                <li>
                  <a href={site.bookingLogin}>
                    <i className="fa-solid fa-calendar-check" />
                    Book Online
                    <span>
                      <i className="fa-solid fa-arrow-right-long" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="hotelio-category-box">
              <h3 className="category-title">Tags</h3>
              <ul className="list_category">
                {TAGS.map((t) => (
                  <li key={t.label}>
                    <Link to={t.path}>{t.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="custom-scroll">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- small building blocks for the content column ---------- */

export function DetailThumb({ src, alt }) {
  return (
    <div className="hotelio-thumb image-anime">
      <img loading="lazy" decoding="async" src={src} srcSet={srcSet(src)} sizes="(max-width: 991px) 100vw, 66vw" alt={alt} />
    </div>
  );
}

export function DetailTitle({ children, variant = "" }) {
  return (
    <div className={`hotelio-title ${variant}`.trim()}>
      <h2>{children}</h2>
    </div>
  );
}

export function DetailText({ paragraphs = [] }) {
  return (
    <div className="hotelio-description">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 50)}>{p}</p>
      ))}
    </div>
  );
}

/** Two-column check list (".hotelio-single-box"). */
export function CheckList({ items = [] }) {
  const half = Math.ceil(items.length / 2);
  const cols = items.length > 3 ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <div className="row">
      {cols.map((col, i) => (
        <div className={cols.length > 1 ? "col-lg-6 col-md-6" : "col-lg-12"} key={i}>
          <div className="hotelio-single-box">
            <ul>
              {col.map((it, j) => (
                <li key={typeof it === "string" ? it : j}>
                  <img loading="lazy" decoding="async" src="/assets/images/inner-page/check-icon.png" alt="" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PriceBox({ price, details = [], cta = { label: "book now", path: "/contact-us" } }) {
  return (
    <div className="amg-price-box" data-spotlight>
      <div>
        <h3>{price}</h3>
        {details.map((d) => (
          <p key={d}>{d}</p>
        ))}
      </div>
      <div className="bokking-btn defult-btn">
        <Link to={cta.path} className="amg-shimmer">
          {cta.label} <i className="fa-solid fa-arrow-right" />
        </Link>
      </div>
    </div>
  );
}

export function Highlights({ items = [] }) {
  return (
    <div className="amg-highlights">
      {items.map((h) => (
        <div className="amg-highlight" key={h.title} data-spotlight>
          <img loading="lazy" decoding="async" src={h.icon} alt="" />
          <div>
            <h6>{h.title}</h6>
            {h.text && <span>{h.text}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Photo grid; every photo opens in the lightbox (MediaPopup). */
export function PhotoGrid({ images = [] }) {
  const seen = new Set();
  const unique = images.filter((im) => {
    const src = typeof im === "string" ? im : im.src;
    if (seen.has(src)) return false;
    seen.add(src);
    return true;
  });
  return (
    <div className="amg-gallery-grid">
      {unique.map((im) => {
        const src = typeof im === "string" ? im : im.src;
        const alt = typeof im === "string" ? "Amegundi Resort" : im.alt;
        return (
          <a className="popup-image" href={src} key={src}>
            <img src={src} srcSet={srcSet(src)} sizes="(max-width: 767px) 65vw, (max-width: 991px) 43vw, 29vw" alt={alt} loading="lazy" decoding="async" />
          </a>
        );
      })}
    </div>
  );
}
