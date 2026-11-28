import { Link } from "react-router-dom";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import usePageMeta from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({ title: "Page Not Found" });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title="404" current="Page Not Found" />
      <div className="container text-center" style={{ padding: "120px 0" }}>
        <h2>Oops! The page you are looking for does not exist.</h2>
        <div className="bokking-btn defult-btn" style={{ marginTop: 30, display: "inline-block" }}>
          <Link to="/">Back To Home</Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
