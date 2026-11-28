import { Link } from "react-router-dom";
import useStickyHeader from "@/hooks/useStickyHeader";
import { site } from "@/data/site";
import NavMenu from "./NavMenu";
import MobileMenu from "./MobileMenu";
import { ArrowRightIcon, PhoneIcon } from "./HeaderIcons";

function Logo() {
  return (
    <div className="header-logo">
      <Link className="active_logo" to="/">
        <img src={site.logo} alt={site.name} />
      </Link>{" "}
      <Link className="logo_two" to="/">
        <img src={site.logo} alt={site.name} />
      </Link>
    </div>
  );
}

function HeaderRight() {
  return (
    <div className="header-right-wrapper">
      <div className="header-call-info">
        <p>
          <PhoneIcon /> Call : <a href={site.phoneHref}>{site.phone}</a>
        </p>
      </div>{" "}
      <div className="header-sidebar">
        <div className="header-btn">
          <Link to="/contact-us" className="amg-shimmer">
            BOOK Now <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Site header = desktop header + mobile menu.
 *
 * variant:
 *  - "one"   home page
 *  - "inner" inner pages (default)
 */
export default function Header({ variant = "inner" }) {
  const sticky = useStickyHeader(100);

  const classes = ["travelik-header-area", variant === "two" && "two", sticky && "sticky"].filter(Boolean).join(" ");

  return (
    <>
      <div className={classes} id="sticky-header">
        <div className="container-fluid">
          <div className="row header-wrap align-items-center amg-header-row">
            <div className="col-auto">
              <Logo />
            </div>
            <div className="col">
              <div className="header-menu text-center">
                <NavMenu />
              </div>
            </div>
            <div className="col-auto">
              <HeaderRight />
            </div>
          </div>
        </div>
      </div>

      <MobileMenu />
    </>
  );
}
