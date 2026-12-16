import { PageHero } from "../../components/PageHero.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { LegalContentSection } from "./sections/LegalContentSection.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";

export function LegalPage({ kind }) {
  const isPrivacy = kind === "privacy";
  return (
    <>
      <main>
        <PageHero eyebrow="Legal" title={isPrivacy ? "Privacy policy" : "Terms of service"} copy="Effective date: January 1, 2024" />
        <LegalContentSection kind={kind} />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
