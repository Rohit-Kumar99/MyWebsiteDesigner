import { useEffect, useState } from "react";
import { testimonials } from "../../data.js";
import { CaseDialog } from "../../components/CaseStudy.jsx";
import { ContactSection } from "../../components/ContactSection.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { ClientResultsSection } from "./sections/ClientResultsSection.jsx";
import { ProofSection } from "./sections/ProofSection.jsx";
import { FeaturedWorkSection } from "./sections/FeaturedWorkSection.jsx";
import { TestimonialsSection } from "./sections/TestimonialsSection.jsx";
import { ServicesSection } from "./sections/ServicesSection.jsx";
import { IndustriesSection } from "./sections/IndustriesSection.jsx";
import { ProcessSection } from "./sections/ProcessSection.jsx";
import { AssessmentPromoSection } from "./sections/AssessmentPromoSection.jsx";
import { HomeHeroSection } from "./sections/HomeHeroSection.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";
import { pageCtas } from "../../data/pageCtas.js";

export function HomePage() {
  const [activeQuote, setActiveQuote] = useState(0);
  const [selectedCase, setSelectedCase] = useState(null);
  useEffect(() => {
    if (testimonials.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden)
        setActiveQuote((i) => (i + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <HomeHeroSection />
        <ClientResultsSection />
        <ServicesSection />
        <ProofSection />
        <FeaturedWorkSection onOpen={setSelectedCase} />
        <IndustriesSection />
        <ProcessSection />
        <TestimonialsSection activeQuote={activeQuote} setActiveQuote={setActiveQuote} />
        <AssessmentPromoSection />
        <ContactSection className="home-contact-spacing" />
        <CtaBanner {...pageCtas.home} />
      </main>
      <Footer />
      <CaseDialog item={selectedCase} close={() => setSelectedCase(null)} />
    </>
  );
}
