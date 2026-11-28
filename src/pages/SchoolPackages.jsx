import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, { CheckList, DetailText, DetailThumb, DetailTitle } from "@/components/sections/inner/DetailLayout";
import usePageMeta from "@/hooks/usePageMeta";
import { school } from "@/data/pages";
import { dayOutSidebar } from "@/data/sidebars";

// amegundi.com/school-packages/
export default function SchoolPackages() {
  usePageMeta({ title: "School Packages" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={school.title} bg={school.banners} trail={[{ label: "Day Out Packages", path: "/one-day-outing-resorts-in-bangalore" }]} />
      <DetailLayout sidebar={dayOutSidebar("/school-packages")}>
        <DetailThumb src={school.banners[1]} alt={school.title} />
        <DetailTitle>{school.notice}</DetailTitle>
        <DetailText paragraphs={[school.contact]} />
        <DetailTitle variant="two">{school.menuTitle}</DetailTitle>
        <table className="amg-table">
          <tbody>
            {school.menu.map((m) => (
              <tr key={m.time}>
                <th>
                  {m.time} <br /> <span style={{ color: "#339934" }}>{m.timeValue}</span>
                </th>
                <td>
                  <strong>{m.menu}</strong> {m.items}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <DetailTitle variant="two">{school.inclusiveTitle}</DetailTitle>
        <CheckList items={school.inclusive} />
        <DetailText paragraphs={[school.paid]} />
      </DetailLayout>
      <OfferSection
        title={
          <>
            plan a school trip <br /> to amegundi
          </>
        }
        amount={20}
        prefix=""
        caption="Students – one teacher entry free"
        button={{ label: "call +91-8929100666", path: "/contact-us" }}
      />
      <Footer />
    </>
  );
}
