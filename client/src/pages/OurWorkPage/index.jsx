import { useState } from "react";
import { ButtonLink } from "../../components/ButtonLink.jsx";
import { PageHero } from "../../components/PageHero.jsx";
import { CaseDialog } from "../../components/CaseStudy.jsx";
import { ContactSection } from "../../components/ContactSection.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { ProjectListingSection } from "./sections/ProjectListingSection.jsx";
import { WorkTestimonialsSection } from "./sections/WorkTestimonialsSection.jsx";
import { PortfolioSummarySection } from "./sections/PortfolioSummarySection.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";
import { pageCtas } from "../../data/pageCtas.js";

export function WorkPage() {
  const [selectedCase, setSelectedCase] = useState(null);
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <PageHero
          className="page-hero-dark"
          eyebrow="Portfolio"
          title={<>Real results for <em>Real American businesses.</em></>}
          copy="We don't just build pretty websites. We build revenue-generating machines. See the numbers behind our most impactful projects."
          actions={
            <>
              <ButtonLink to="/contact">Start your project</ButtonLink>
              <ButtonLink to="/our-work#projects" secondary>
                Explore the work
              </ButtonLink>
            </>
          }
        />
        <PortfolioSummarySection />
        <ProjectListingSection onOpen={setSelectedCase} />
        <WorkTestimonialsSection />
        <ContactSection />
        <CtaBanner {...pageCtas.ourWork} />
      </main>
      <Footer />
      <CaseDialog item={selectedCase} close={() => setSelectedCase(null)} />
    </>
  );
}
