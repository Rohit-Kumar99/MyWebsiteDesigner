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

export function AboutPage() {
  return (
    <>
      <main>
        <PageHero
          className="page-hero-dark"
          eyebrow="Our story"
          title={<>Built by Americans, <em>for American businesses.</em></>}
          copy="We started MyWebsiteDesigner.US after seeing too many small businesses get burned by slow, generic websites. There had to be a better way."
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
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
