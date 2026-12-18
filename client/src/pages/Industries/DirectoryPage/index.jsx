import { Link } from "react-router-dom";
import { industries } from "../../../data.js";
import { PageHero } from "../../../components/PageHero.jsx";
import { CtaBanner } from "../../../components/CtaBanner.jsx";
import { pageCtas } from "../../../data/pageCtas.js";
import { Footer } from "../../../components/SiteFooter.jsx";
import { IndustryDirectoryIcon, industryDirectoryDetails } from "./content.jsx";
import { LineIcon } from "../../../components/LineIcon.jsx";

const allIndustries = industries.flatMap((group, groupIndex) =>
  group.items.map((industry, industryIndex) => ({
    ...industry,
    groupIndex,
    industryIndex,
  })),
);

export function IndustriesDirectoryPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="industry-directory-page">
        <div className="industry-breadcrumbs">
          <div className="container">
            <Link to="/">Home</Link>
            <LineIcon name="chevronRight" size={14} className="industry-breadcrumb-separator" />
            <span aria-current="page">Industries</span>
          </div>
        </div>

        <PageHero
          className="page-hero-dark industry-directory-hero"
          eyebrow="Industry expertise"
          title={<>We Speak Your <em>Industry’s Language</em></>}
          copy="We’ve built websites for 25+ U.S. industries. We know your customers, your competitors, and what it takes to win online in your market. Choose yours below."
          actions={
            <>
              <Link className="button" to="/contact">Book a Free Discovery Call</Link>
              <Link className="button button-line" to="/our-work">View Our Work</Link>
            </>
          }
        />

        <section className="section industry-directory-list" aria-labelledby="industry-directory-title">
          <div className="container">
            <div className="industry-directory-heading">
              <p className="eyebrow">All industries</p>
              <h2 id="industry-directory-title">Find Your Industry</h2>
              <p>From local service businesses to national brands — we’ve built sites that generate real results for real American businesses.</p>
            </div>
            <div className="industry-directory-grid">
              {allIndustries.map((industry) => {
                const [description, icon] = industryDirectoryDetails[industry.path] || [
                  "Websites tailored to your customers, services, and growth goals.",
                  "monitor",
                ];

                return (
                  <Link className="industry-directory-card" to={industry.path} key={industry.path}>
                    <span className={`industry-directory-icon tone-${(industry.groupIndex + industry.industryIndex) % 2}`}>
                      <IndustryDirectoryIcon name={icon} />
                    </span>
                    <h3>{industry.name}</h3>
                    <p>{description}</p>
                    <span className="industry-directory-explore">Explore <LineIcon name="arrowRight" size={16} /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <CtaBanner
          className="industry-directory-cta"
          {...pageCtas.industriesDirectory}
        />
      </main>
      <Footer />
    </>
  );
}
