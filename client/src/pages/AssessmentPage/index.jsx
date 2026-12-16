import { PageHero } from "../../components/PageHero.jsx";
import { ContactSection } from "../../components/ContactSection.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { AssessmentQuizSection } from "./sections/AssessmentQuizSection.jsx";
import { AssessmentScoreGuide } from "./sections/AssessmentScoreGuide.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";

export function AssessmentPage() {
  return (
    <>
      <main>
        <PageHero
          eyebrow="Free lead magnet"
          title="Is your business AI-ready?"
          copy="Five quick questions. A clear score and practical next steps for your business — personalized in about three minutes. No email required."
        />
        <AssessmentQuizSection />
        <AssessmentScoreGuide />
        <ContactSection compact />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
