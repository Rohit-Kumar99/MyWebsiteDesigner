import { Link } from "react-router-dom";
import { services } from "../../../data.js";
import { Arrow } from "../../../components/ButtonLink.jsx";
import { LineIcon } from "../../../components/LineIcon.jsx";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function ServicesSection() {
  return (
    <section className="section section-services" id="services">
      <div className="container">
        <div className="split-intro">
          <SectionIntro eyebrow="Our services" title="Everything your online presence needs." copy="From a stunning first impression to a full digital growth engine — we cover the pillars of online success for U.S. businesses." />
          <Link className="text-link desktop-link" to="/pricing">Explore pricing <Arrow /></Link>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <Link className="service-card" key={service.name} to={service.path}>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className={`service-icon ${service.number === "02" ? "web-dev-service" : ""}`}>
                  <LineIcon name={service.icon} size={20} />
                </span>
              </div>
              <h3>{service.name}</h3><p>{service.description}</p>
              <span className="service-bottom">{service.title}<Arrow /></span>
            </Link>
          ))}
        </div>
        <div className="mobile-centered"><Link className="text-link" to="/pricing">Explore pricing <Arrow /></Link></div>
      </div>
    </section>
  );
}
