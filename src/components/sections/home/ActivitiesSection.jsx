import { Link } from "react-router-dom";
import SectionTitle from "@/components/ui/SectionTitle";
import { activities, activityTag } from "@/data/activities";
import { home } from "@/data/pages";
import ActivitiesExpanding from "./ActivitiesExpanding";
import { srcSet } from "@/data/site";

/**
 * Template ".team-sectoin" grid – adventure activities.
 * `limit` shows the first N activities (home page) with a link to the Adventure Games page.
 * layout="grid" (default): the template cards (Adventure Games page).
 * layout="expanding": expanding image cards (home page).
 */
export default function ActivitiesSection({
  layout = "grid",
  limit,
  tag = "activities",
  line1 = "Team Outings and Adventure",
  line2 = "Activities for All Ages",
  intro = home.activitiesIntro,
  className = "",
}) {
  const list = limit ? activities.slice(0, limit) : activities;
  return (
    <div className={`team-sectoin ${className}`.trim()}>
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-12 pb-60">
            <SectionTitle tag={tag} line1={line1} line2={line2} center>
              {intro && <p className="section-desc text-center mt-3">{intro}</p>}
            </SectionTitle>
          </div>
        </div>
        {layout === "expanding" ? (
          <div className="row">
            <div className="col-lg-12">
              <ActivitiesExpanding limit={limit || 8} />
            </div>
          </div>
        ) : (
        <div className="row advance-wrap">
          {list.map((a, i) => (
            <div className="col-xl-3 col-lg-4 col-md-6 advance-item" key={a.title}>
              <div
                className="team-single-box wow fadeInUp"
                data-wow-delay={i % 4 ? `${(i % 4) * 150 + 150}ms` : undefined}
                data-spotlight
              >
                <div className="team-thumb">
                  <figure>
                    <img src={a.image} srcSet={srcSet(a.image)} sizes="(max-width: 767px) 175vw, (max-width: 1199px) 58vw, 44vw" alt={a.title} loading="lazy" decoding="async" />
                  </figure>
                  <ul className="team-social">
                    <li>
                      <Link to="/adventure-resort-in-Bangalore" aria-label={`${a.title} – Adventure Games`}>
                        <i className="fa-solid fa-person-hiking" />
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="team-content">
                  <h1 className="team-name">{a.title}</h1>
                  <p className="team-bio">{activityTag(a.title)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
        {limit && (
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="bokking-btn defult-btn wow fadeInUp" style={{ display: "inline-block" }}>
                <Link to="/adventure-resort-in-Bangalore" className="amg-shimmer">
                  view all adventure games <i className="fa-solid fa-arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
