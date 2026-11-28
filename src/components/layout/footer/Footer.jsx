import { Fragment } from "react";
import { Link } from "react-router-dom";
import { quickLinks, site, srcSet } from "@/data/site";
import { homeGallery } from "@/data/gallery";

/** Site footer – template ".main-footer-one.classic" with Amegundi content. */
export default function Footer() {
  return (
    <footer className="main-footer-one classic">
      <div className="main-footer-section">
        <div className="auto-container">
          <div className="row">
            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="footer-widget-content social">
                <div className="logo">
                  <Link to="/">
                    <img loading="lazy" decoding="async" src={site.footerLogo} alt={site.name} />
                  </Link>
                </div>
                <div className="footer-desc">{site.about[0]}</div>{" "}
                <ul className="footer-social">
                  {site.social.map((s, i) => (
                    <Fragment key={s.label}>
                      {i > 0 && " "}
                      <li>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                          <i className={s.icon} />
                        </a>
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-12">
              <div className="footer-widget-content right">
                <h3 className="footer-title">Quick Links</h3>{" "}
                <ul className="footer-menu">
                  {quickLinks.map((l, i) => (
                    <Fragment key={l.path}>
                      {i > 0 && " "}
                      <li>
                        <Link to={l.path}>
                          {l.label} <i className="fa-solid fa-arrow-right" />
                        </Link>
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-12">
              <div className="footer-widget-content">
                <h3 className="footer-title">Contact Us</h3>
                <div className="footer-content">
                  <div className="location">
                    <span>Our Address</span>
                    {site.addressShort[0]} <br /> {site.addressShort[1]}
                  </div>{" "}
                  <ul className="contact-info">
                    <li className="email-text">
                      <a href={site.phoneHref}>Phone No: {site.phone}</a>
                    </li>{" "}
                    <li className="email-address">
                      <a href={site.emailHref}>{site.email}</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-12">
              <div className="footer-widget-content">
                <h3 className="footer-title">Gallery</h3>
                <div className="recent-post">
                  {homeGallery.slice(0, 6).map((src, i) => (
                    <Fragment key={src}>
                      {i > 0 && " "}
                      <Link to="/gallery" className="amg-thumb-sq">
                        <img src={src} srcSet={srcSet(src)} sizes="200px" alt="Amegundi Resort gallery" loading="lazy" decoding="async" />
                      </Link>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="copyright-text">
                  Copyright © {new Date().getFullYear()} <Link to="/">{site.name}</Link> |{" "}
                  <a href={site.credit.href} target="_blank" rel="noopener noreferrer">
                    {site.credit.label}
                  </a>
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="footer-bottom-menu">
                  <ul>
                    <li>
                      <span>GST No: {site.gst}</span>
                    </li>{" "}
                    <li>
                      <a href={site.bookingLogin}>
                        Login
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
