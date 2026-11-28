import { Fragment } from "react";
import { Link } from "react-router-dom";
import { site } from "@/data/site";

/** Off-canvas info panel (".xs-sidebar-group.info-group"), opened from the header hamburger. */
export default function SidebarInfo({ open = false, onClose }) {
  const close = (e) => {
    e.preventDefault();
    onClose?.();
  };

  return (
    <div className={`xs-sidebar-group info-group${open ? " isActive" : ""}`}>
      <div className="xs-overlay xs-bg-black" onClick={close} />
      <div className="xs-sidebar-widget">
        <div className="sidebar-widget-container">
          <div className="widget-heading">
            <a href="#" className="close-side-widget" onClick={close}>
              <i className="far fa-times-circle" />
            </a>
          </div>
          <div className="sidebar-textwidget">
            <div className="sidebar-info-contents">
              <div className="content-inner">
                <div className="nav-logo">
                  <Link to="/">
                    <img src={site.footerLogo} alt={site.name} />
                  </Link>
                </div>
                <div className="content-box">
                  <h2>About Us</h2>{" "}
                  <p className="text">{site.about[0]}</p>{" "}
                  <Link to="/contact-us" className="theme-btn btn-style-two">
                    <span>Contact Us</span> <i className="fas fa-heart" />
                  </Link>
                </div>
                <div className="contact-info">
                  <h2>Contact Info</h2>{" "}
                  <ul className="list-style-one">
                    <li>
                      <span>
                        <i className="fa-solid fa-location-dot" />
                      </span>
                      {site.address}
                    </li>{" "}
                    <li>
                      <span>
                        <i className="fa-solid fa-phone-volume" />
                      </span>
                      <a href={site.phoneHref}>{site.phone}</a>
                    </li>{" "}
                    <li>
                      <span>
                        <i className="fa-regular fa-envelope" />
                      </span>
                      <a href={site.emailHref}>{site.email}</a>
                    </li>
                  </ul>
                </div>{" "}
                <ul className="social-box">
                  {site.social.map((s, i) => (
                    <Fragment key={s.label}>
                      {i > 0 && " "}
                      <li className={s.label.toLowerCase()}>
                        <a href={s.href} className={s.icon} target="_blank" rel="noopener noreferrer" aria-label={s.label} />
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
