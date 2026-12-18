import { PageHero } from "../../components/PageHero.jsx";
import { ButtonLink } from "../../components/ButtonLink.jsx";
import { ContactSection } from "../../components/ContactSection.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { StorySection } from "./sections/StorySection.jsx";
import { MissionSection } from "./sections/MissionSection.jsx";
import { ValuesSection } from "./sections/ValuesSection.jsx";
import { TeamSection } from "./sections/TeamSection.jsx";
import { AboutProcessSection } from "./sections/AboutProcessSection.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";
import { pageCtas } from "../../data/pageCtas.js";

export function AboutPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <PageHero
          className="page-hero-dark"
          eyebrow="Our story"
          title={<>Built by Americans, for <em> American businesses.</em></>}
          copy="We started MyWebsiteDesigner.US because we saw too many U.S. small businesses getting burned by overseas agencies and cookie-cutter templates. There had to be a better way."
          actions={
            <>
              <ButtonLink to="/contact">Work with us</ButtonLink>
              <ButtonLink to="/our-work" secondary>
                See our work
              </ButtonLink>
            </>
          }
        />
        <StorySection />
        <MissionSection />
        <ValuesSection />
        <TeamSection />
        <AboutProcessSection />
        <ContactSection />
        <CtaBanner {...pageCtas.about} />
      </main>
      <Footer />
    </>
  );
}
