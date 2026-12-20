import { PageHero } from "../../components/PageHero.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { LegalContentSection } from "./sections/LegalContentSection.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";
import { pageCtas } from "../../data/pageCtas.js";

export function LegalPage({ kind }) {
  const isPrivacy = kind === "privacy";
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <PageHero
          className="page-hero-dark"
          eyebrow="Legal"
          title={isPrivacy ? "Privacy policy" : "Terms of service"}
          copy="Effective date: January 1, 2024"
        />
        <LegalContentSection kind={kind} />
        <CtaBanner {...(isPrivacy ? pageCtas.privacy : pageCtas.terms)} />
      </main>
      <Footer />
    </>
  );
}
