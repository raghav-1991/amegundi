import { useState } from "react";
import SectionTitle from "./SectionTitle";

/**
 * Animated FAQ accordion (smooth height animation, one item open at a time).
 * `inline` renders it without the section wrapper, for use inside detail pages.
 */
export default function FaqSection({ items = [], title = "Frequently Asked Questions", tag = "FAQs", inline = false }) {
  const [open, setOpen] = useState(0);
  if (!items.length) return null;

  const list = (
    <div className="amg-faq-list">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `faq-${i}`;
        return (
          <div key={item.q} className={`amg-faq-item${isOpen ? " open" : ""}`}>
            <button
              type="button"
              className="amg-faq-question"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span>
                <span className="amg-faq-num">{String(i + 1).padStart(2, "0")}</span>
                {item.q}
              </span>
              <span className="amg-faq-icon">
                <i className="fa-solid fa-plus" />
              </span>
            </button>
            <div className="amg-faq-answer" id={id} role="region">
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (inline) {
    return (
      <div className="amg-faq-section is-inline">
        <div className="hotelio-title two">
          <h2>{title}</h2>
        </div>
        {list}
      </div>
    );
  }

  return (
    <div className="amg-faq-section">
      <div className="auto-container">
        <SectionTitle tag={tag} line1="Frequently Asked" line2="Questions" center />
        <div className="row justify-content-center">
          <div className="col-xl-10">{list}</div>
        </div>
      </div>
    </div>
  );
}
