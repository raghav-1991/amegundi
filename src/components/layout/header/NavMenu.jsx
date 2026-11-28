import { Fragment } from "react";
import { NavLink } from "react-router-dom";
import { mainMenu } from "@/data/site";

// Items are separated by a space, exactly like the whitespace between <li> tags in the HTML
// (the template styles menu items as inline-block).
const spaced = (list, render) =>
  list.map((item, i) => (
    <Fragment key={item.path || item.href || item.label || i}>
      {i > 0 && " "}
      {render(item)}
    </Fragment>
  ));

const externalProps = (href) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Renders an internal route, an external URL or a "#" placeholder with the same markup. */
export function MenuLink({ item, children, ...rest }) {
  if (item.href) {
    return (
      <a href={item.href} {...externalProps(item.href)} {...rest}>
        {children}
      </a>
    );
  }
  if (item.path) {
    return (
      <NavLink to={item.path} end={item.path === "/"} {...rest}>
        {children}
      </NavLink>
    );
  }
  return (
    <a href="#" {...rest}>
      {children}
    </a>
  );
}

/** Desktop navigation (ul.nav_scroll) – Amegundi menu structure. */
export default function NavMenu({ items = mainMenu }) {
  return (
    <ul className="nav_scroll">
      {spaced(items, (item) => (
        <li>
          <MenuLink item={item}>
            {item.label}
            {item.children && <i className="fa-solid fa-chevron-down" />}
          </MenuLink>
          {item.children && (
            <>
              {" "}
              <ul className="sub_menu">
                {spaced(item.children, (link) => (
                  <li>
                    <MenuLink item={link}>{link.label}</MenuLink>
                  </li>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
