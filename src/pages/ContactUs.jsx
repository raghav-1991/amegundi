import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import ArrowIcon from "@/components/ui/ArrowIcon";
import usePageMeta from "@/hooks/usePageMeta";
import { contactPage, galleryBanner } from "@/data/pages";
import { site } from "@/data/site";

// amegundi.com/contact-us/
export default function ContactUs() {
  usePageMeta({ title: "Contact Us" });

  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("first_name")} ${d.get("last_name")}`,
      `Email: ${d.get("email")}`,
      `Phone: ${d.get("phone")}`,
      "",
      d.get("message") || "",
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Enquiry from amegundi.com")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={contactPage.title} bg={galleryBanner} />
      <div className="travel-appoinment">
        <div className="container">
          <div className="row contact-info_item">
            <div className="col-lg-4 col-md-6">
              <div className="contact-service-box" data-spotlight>
                <div className="contact-service-content">
                  <div className="contact-icon">
                    <i className="fas fa-map-marker-alt" />
                  </div>
                  <div className="contact-address">
                    <h2>Address</h2>
                    <span>
                      <a href={site.mapLink} target="_blank" rel="noopener noreferrer">
                        {site.addressShort[0]} <br /> {site.addressShort[1]}
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="contact-service-box" data-spotlight>
                <div className="contact-service-content">
                  <div className="contact-icon">
                    <i className="fas fa-phone-alt" />
                  </div>
                  <div className="contact-address">
                    <h2>Phone No</h2>
                    <span>
                      <a href={site.phoneHref}>{site.phone}</a>
                      <br />
                      <a href={site.phone2Href}>{site.phone2}</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="contact-service-box last" data-spotlight>
                <div className="contact-service-content">
                  <div className="contact-icon">
                    <i className="fa-regular fa-envelope" />
                  </div>
                  <div className="contact-address">
                    <h2>Email</h2>
                    <span>
                      <a href={site.emailHref}>{site.email}</a>
                      <br />
                      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                        WhatsApp: {site.phone}
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="contact-section__inner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="google-map">
                <iframe
                  title="Amegundi Resort location"
                  src={site.mapEmbed}
                  height="630"
                  width="600"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact-form-box">
                <h2 className="form__title">{contactPage.formTitle}</h2>
                <p className="glass-muted" style={{ marginBottom: 20 }}>{site.unit}</p>
                <form onSubmit={submit}>
                  <div className="row">
                    <div className="col-lg-6 col-md-6">
                      <div className="form-box">
                        <input type="text" name="first_name" placeholder="First Name*" required />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                      <div className="form-box">
                        <input type="text" name="last_name" placeholder="Last Name*" required />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                      <div className="form-box">
                        <input type="email" name="email" placeholder="Email*" required />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                      <div className="form-box">
                        <input type="tel" name="phone" placeholder="Phone*" required />
                      </div>
                    </div>
                    <div className="col-lg-12 col-md-12">
                      <div className="form-box message">
                        <textarea name="message" cols="30" rows="10" placeholder="Message" />
                      </div>
                    </div>
                    <div className="contact-form">
                      <button type="submit" className="amg-shimmer">
                        Send Message <ArrowIcon />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
