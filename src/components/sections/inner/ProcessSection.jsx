import SectionTitle from "@/components/ui/SectionTitle";

/** Template ".work-process-section" numbered boxes – team building games. */
export default function ProcessSection({ tag, line1, line2, intro, items = [] }) {
  const pos = ["", " bx2 center", " right"];
  return (
    <div className="work-process-section">
      <div className="auto-container">
        <div className="row">
          <div className="col-lg-12">
            <SectionTitle className="pb-10" tag={tag} line1={line1} line2={line2} center>
              {intro && <p className="section-desc text-center mt-3">{intro}</p>}
            </SectionTitle>
          </div>
        </div>
        <div className="row process__upper">
          {items.map((it, i) => (
            <div className="col-lg-4 col-md-6 mb-4" key={it.title}>
              <div className={`process-single-box${pos[i % 3]}`} data-spotlight>
                <div className="process-bg-buler" />
                <div className="process-number">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="process-contnet">
                  <h1>{it.title}</h1>
                  <p>{it.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="process-all-sp">
        <div className="shape2 dance">
          <img loading="lazy" decoding="async" src="/assets/images/home2/process-sp2.png" alt="" />
        </div>
      </div>
    </div>
  );
}
