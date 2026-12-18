import { PageHero } from "../../components/PageHero.jsx";
import { ContactSection } from "../../components/ContactSection.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { PricingPlansSection } from "./sections/PricingPlansSection.jsx";
import { PricingDetailsSections } from "./sections/PricingDetailsSections.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";
import { pageCtas } from "../../data/pageCtas.js";

export function PricingPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <PageHero
          className="page-hero-dark"
          eyebrow="Pricing"
          title={<>Simple, <em>Transparent Pricing</em> for every Business.</>}
          copy="No surprise fees. No long-term contracts. Pick the plan that fits your goals — and we’ll handle everything else."
        />
        <PricingPlansSection />
        <PricingDetailsSections />
        <ContactSection />
        <CtaBanner {...pageCtas.pricing} />
      </main>
      <Footer />
    </>
  );
}
