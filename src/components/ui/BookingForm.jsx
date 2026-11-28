import { Fragment, useState } from "react";
import { site } from "@/data/site";
import { dayOutPackages } from "@/data/packages";
import { rooms } from "@/data/accommodation";
import { ActivityIcon, CalendarIcon, PinIcon } from "./Icons";

const TABS = [
  { key: "dayout", label: "DAY OUT", icon: "/assets/images/main-home/bokking-tab3.svg" },
  { key: "stay", label: "STAY", icon: "/assets/images/main-home/bokking-tab1.svg" },
  { key: "events", label: "EVENTS", icon: "/assets/images/main-home/bokking-tab2.svg" },
];

const OPTIONS = {
  dayout: dayOutPackages.map((p) => `${p.title} – Rs.${p.price}/head`),
  stay: rooms.map((r) => r.title),
  events: ["Team Outing", "Event Management", "Photoshoot", "School Package"],
};
const FIRST_LABEL = { dayout: "PACKAGE", stay: "ACCOMMODATION", events: "OCCASION" };
const GUESTS = ["1-2 Guests", "3-4 Guests", "5-10 Guests", "11-30 Guests", "31-50 Guests", "50+ Guests"];

/**
 * Template booking bar (".bokking-tabs" + ".travel-boking").
 * Sends the enquiry to the resort's WhatsApp, the same channel amegundi.com uses.
 */
export default function BookingForm({ className = "", withAuthor = true, authorImage }) {
  const [tab, setTab] = useState("dayout");

  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hi Amegundi Resort, I'd like to book (${TABS.find((t) => t.key === tab).label}):`,
      `${FIRST_LABEL[tab]}: ${data.get("choice")}`,
      `Guests: ${data.get("guests")}`,
      `Date: ${data.get("date") || "Flexible"}`,
    ].join("\n");
    window.open(`https://api.whatsapp.com/send?phone=${site.whatsappNumber}&text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <>
      <div className="bokking-tabs wow fadeInUp">
        <div className="tab-buttons">
          {TABS.map((t, i) => (
            <Fragment key={t.key}>
              {i > 0 && " "}
              <button type="button" className={`tab${tab === t.key ? " active" : ""}`} onClick={() => setTab(t.key)}>
                <img src={t.icon} alt="" />
                {t.label}
              </button>
            </Fragment>
          ))}
        </div>
      </div>
      <div className={`travel-boking amg-glow wow fadeInUp ${className}`.trim()}>
        {withAuthor && authorImage && (
          <div className="bokking-author">
            <img src={authorImage} alt="Amegundi Resort" />
          </div>
        )}
        <form onSubmit={submit}>
          <div className="add-bg active">
            <div className="booking-box">
              <div className="bokking-main-card">
                <h1 className="bokking-title">
                  <PinIcon /> {FIRST_LABEL[tab]}
                </h1>{" "}
                <div className="booking-input-box">
                  <select name="choice" key={tab} aria-label={FIRST_LABEL[tab]}>
                    {OPTIONS[tab].map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="bokking-main-card">
                <h1 className="bokking-title">
                  <ActivityIcon /> guests
                </h1>{" "}
                <div className="booking-input-box">
                  <select name="guests" aria-label="Guests">
                    {GUESTS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="bokking-main-card">
                <h1 className="bokking-title">
                  <CalendarIcon /> date
                </h1>{" "}
                <div className="booking-input-box">
                  <input type="date" id={`amg-date-${tab}`} name="date" />
                  <label htmlFor={`amg-date-${tab}`}>Arrival Date</label>
                </div>
              </div>
              <div className="booking-button">
                <button type="submit" className="amg-shimmer">
                  <i className="fa-brands fa-whatsapp" />
                  book now
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
