import { useNavigate } from "react-router-dom";
import SectionTitle from "@/components/ui/SectionTitle";
import FrostedFolderLookbook from "@/components/ui/FrostedFolderLookbook";
import { dayOutPackages, otherOffers } from "@/data/packages";
import { home } from "@/data/pages";

// The four packages in the folder: the three day out packages + the adventure games offer.
// Module-level so the list keeps its identity between renders.
const packages = [
  ...dayOutPackages.map((p) => ({ path: p.path, label: "Day Out", title: p.title, image: p.images[0], price: p.price, time: p.time })),
  ...otherOffers,
]
  .slice(0, 4)
  .map((c) => ({
    path: c.path,
    image: c.image,
    alt: c.title,
    // skip the label when the name already says it ("Adventure Games" / ADVENTURE)
    code: c.title.toLowerCase().includes(c.label.toLowerCase()) ? undefined : c.label,
    title: c.title.replace(/ Package$/, ""),
    // "9:00 am to 6:00 pm" -> "9am to 6pm", so every caption fits on a phone-sized print
    detail: `Rs.${c.price.toLocaleString("en-IN")} / head · ${c.time.replace(/:00/g, "").replace(/ (am|pm)/gi, "$1")}`,
  }));

/** Template ".populer-section" – Amegundi packages in the frosted folder (opens to four prints). */
export default function PackagesSection({ intro = home.packagesIntro }) {
  const navigate = useNavigate();

  return (
    <div className="populer-section">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <SectionTitle tag="packages" line1="Pick the package that" line2="best suits your budget" center>
              <p className="section-desc text-center">{intro}</p>
            </SectionTitle>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <FrostedFolderLookbook
              title="Day Out"
              subtitle="Packages at Amegundi"
              line="Kanakapura Road · Bangalore"
              footer="Pick your package"
              wordmark="Amegundi"
              sheets={packages}
              openLabel="Open packages"
              closeLabel="Close packages"
              tint="#3fb34a"
              background="transparent"
              height="min(90svh, 820px)"
              autoOpen
              className="amg-folder"
              onSelect={(i) => navigate(packages[i].path)}
              ctaLabel="View more"
              ctaColor="#339934"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
