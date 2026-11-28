import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { mainMenu, site } from "@/data/site";
import { MenuLink } from "./NavMenu";

const revealPos = { right: 0, left: "auto" };

/**
 * Mobile menu (React version of jQuery meanMenu).
 * Renders the same DOM/classes meanMenu generates so meanmenu.min.css styles it unchanged.
 */
export default function MobileMenu({ items = mainMenu }) {
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false); // meanMenu sets the reveal styles on first click
  const [expanded, setExpanded] = useState({});
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setExpanded({});
  }, [pathname]);

  const toggleMenu = (e) => {
    e.preventDefault();
    setTouched(true);
    setOpen((v) => !v);
  };
  const toggleItem = (key) => (e) => {
    e.preventDefault();
    setExpanded((s) => ({ ...s, [key]: !s[key] }));
  };

  const renderList = (list, level, parentKey) => (
    <ul
      className={level === 0 ? "nav_scroll" : "sub_menu"}
      style={{ display: (level === 0 ? open : expanded[parentKey]) ? "block" : "none" }}
    >
      {list.map((item, i) => {
        const key = `${parentKey}-${i}`;
        const hasChildren = Boolean(item.children?.length);
        const isLast = level === 0 && i === list.length - 1 && !hasChildren;
        return (
          <li key={key} className={isLast ? "mean-last" : undefined}>
            <MenuLink
              item={item}
              onClick={!item.path && !item.href && hasChildren ? toggleItem(key) : () => setOpen(false)}
            >
              {item.label}
            </MenuLink>
            {hasChildren && renderList(item.children, level + 1, key)}
            {hasChildren && (
              <a
                className={`mean-expand${expanded[key] ? " mean-clicked" : ""}`}
                href="#"
                style={{ fontSize: "18px" }}
                onClick={toggleItem(key)}
              >
                {expanded[key] ? "-" : "+"}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="mobile-menu-area sticky d-sm-block d-md-block d-xl-none">
      <div className="mobile-menu mean-container">
        <div className="mean-bar">
          <a
            href="#nav"
            className={`meanmenu-reveal${open ? " meanclose" : ""}`}
            style={touched ? { ...revealPos, textAlign: "center", textIndent: 0, fontSize: "18px" } : revealPos}
            onClick={toggleMenu}
          >
            {open ? (
              "X"
            ) : (
              <>
                <span /> <span /> <span />
              </>
            )}
          </a>
          <nav className="mean-nav">
            <div className="mobile-logo">
              <Link className="logo_img" to="/" title={site.name}>
                <img src={site.footerLogo} alt={site.name} />
              </Link>
            </div>
            {renderList(items, 0, "m")}
          </nav>
        </div>
        <div className="mean-push" />
      </div>
    </div>
  );
}
