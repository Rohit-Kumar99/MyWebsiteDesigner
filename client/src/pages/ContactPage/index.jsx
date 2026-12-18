import { PageHero } from "../../components/PageHero.jsx";
import { ContactSection } from "../../components/ContactSection.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";
import { pageCtas } from "../../data/pageCtas.js";

export function ContactPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <PageHero
          className="page-hero-dark"
          eyebrow="FREE DISCOVERY CALL"
          title={<>Let's Build Something <em>Great Together</em></>}
          copy="Book your free 30-minute discovery call. No obligation, no pressure. Just an honest conversation about your goals and how we can help you hit them."
        />
        <ContactSection compact />
        <CtaBanner {...pageCtas.contact} />
      </main>
      <Footer />
    </>
  );
}
