import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { Header } from "./components/SiteHeader.jsx";
import { RouteCanonical } from "./components/RouteCanonical.jsx";
import { HomePage } from "./pages/HomePage/index.jsx";
import { WorkPage } from "./pages/OurWorkPage/index.jsx";
import { AboutPage } from "./pages/AboutPage/index.jsx";
import { PricingPage } from "./pages/PricingPage/index.jsx";
import { AssessmentPage } from "./pages/AssessmentPage/index.jsx";
import { ContactPage } from "./pages/ContactPage/index.jsx";
import { LegalPage } from "./pages/LegalPage/index.jsx";
import { NotFound } from "./pages/NotFoundPage/index.jsx";
import { WebDesignPage } from "./pages/Services/WebDesignPage/index.jsx";
import { WebDevelopmentPage } from "./pages/Services/WebDevelopmentPage/index.jsx";
import { DigitalMarketingPage } from "./pages/Services/DigitalMarketingPage/index.jsx";
import { AISolutionsPage } from "./pages/Services/AISolutionsPage/index.jsx";
import { RealEstatePage } from "./pages/Industries/LocalHomeServices/RealEstatePage/index.jsx";
import { ContractorsPage } from "./pages/Industries/LocalHomeServices/ContractorsPage/index.jsx";
import { HVACPlumbingPage } from "./pages/Industries/LocalHomeServices/HVACPlumbingPage/index.jsx";
import { AutoDealersPage } from "./pages/Industries/LocalHomeServices/AutoDealersPage/index.jsx";
import { SalonsSpasPage } from "./pages/Industries/LocalHomeServices/SalonsSpasPage/index.jsx";
import { GymsFitnessPage } from "./pages/Industries/LocalHomeServices/GymsFitnessPage/index.jsx";
import { VeterinaryClinicsPage } from "./pages/Industries/LocalHomeServices/VeterinaryClinicsPage/index.jsx";
import { LawFirmsPage } from "./pages/Industries/ProfessionalServices/LawFirmsPage/index.jsx";
import { AccountingFinancePage } from "./pages/Industries/ProfessionalServices/AccountingFinancePage/index.jsx";
import { HealthcarePage } from "./pages/Industries/ProfessionalServices/HealthcarePage/index.jsx";
import { DentalPracticesPage } from "./pages/Industries/ProfessionalServices/DentalPracticesPage/index.jsx";
import { InsurancePage } from "./pages/Industries/ProfessionalServices/InsurancePage/index.jsx";
import { ConsultantsPage } from "./pages/Industries/ProfessionalServices/ConsultantsPage/index.jsx";
import { ArchitectsDesignPage } from "./pages/Industries/ProfessionalServices/ArchitectsDesignPage/index.jsx";
import { RetailEcommercePage } from "./pages/Industries/RetailHospitality/RetailEcommercePage/index.jsx";
import { RestaurantsPage } from "./pages/Industries/RetailHospitality/RestaurantsPage/index.jsx";
import { HotelsMotelsPage } from "./pages/Industries/RetailHospitality/HotelsMotelsPage/index.jsx";
import { TravelAgenciesPage } from "./pages/Industries/RetailHospitality/TravelAgenciesPage/index.jsx";
import { EventPlannersPage } from "./pages/Industries/RetailHospitality/EventPlannersPage/index.jsx";
import { PhotographersPage } from "./pages/Industries/RetailHospitality/PhotographersPage/index.jsx";
import { SaaSTechPage } from "./pages/Industries/TechB2B/SaaSTechPage/index.jsx";
import { ManufacturingPage } from "./pages/Industries/TechB2B/ManufacturingPage/index.jsx";
import { LogisticsTruckingPage } from "./pages/Industries/TechB2B/LogisticsTruckingPage/index.jsx";
import { EducationPage } from "./pages/Industries/TechB2B/EducationPage/index.jsx";
import { NonprofitsPage } from "./pages/Industries/TechB2B/NonprofitsPage/index.jsx";
import { IndustriesDirectoryPage } from "./pages/Industries/DirectoryPage/index.jsx";

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" }),
      );
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <RouteCanonical />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/our-work" element={<WorkPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/ai-readiness" element={<AssessmentPage />} />
        <Route path="/services/web-design" element={<WebDesignPage />} />
        <Route path="/services/web-development" element={<WebDevelopmentPage />} />
        <Route path="/services/digital-marketing" element={<DigitalMarketingPage />} />
        <Route path="/services/ai-solutions" element={<AISolutionsPage />} />

        {/* Industry routes */}
        <Route path="/industries" element={<IndustriesDirectoryPage />} />
        <Route path="/industries/web-design-for-real-estate" element={<RealEstatePage />} />
        <Route path="/industries/web-design-for-contractors" element={<ContractorsPage />} />
        <Route path="/industries/web-design-for-hvac" element={<HVACPlumbingPage />} />
        <Route path="/industries/web-design-for-auto-dealers" element={<AutoDealersPage />} />
        <Route path="/industries/web-design-for-salons" element={<SalonsSpasPage />} />
        <Route path="/industries/web-design-for-gyms" element={<GymsFitnessPage />} />
        <Route path="/industries/web-design-for-vets" element={<VeterinaryClinicsPage />} />
        <Route path="/industries/web-design-for-law-firms" element={<LawFirmsPage />} />
        <Route path="/industries/web-design-for-accountants" element={<AccountingFinancePage />} />
        <Route path="/industries/web-design-for-healthcare" element={<HealthcarePage />} />
        <Route path="/industries/web-design-for-dental" element={<DentalPracticesPage />} />
        <Route path="/industries/web-design-for-insurance" element={<InsurancePage />} />
        <Route path="/industries/web-design-for-consultants" element={<ConsultantsPage />} />
        <Route path="/industries/web-design-for-architects" element={<ArchitectsDesignPage />} />
        <Route path="/industries/web-design-for-retail" element={<RetailEcommercePage />} />
        <Route path="/industries/web-design-for-restaurants" element={<RestaurantsPage />} />
        <Route path="/industries/web-design-for-hotels" element={<HotelsMotelsPage />} />
        <Route path="/industries/web-design-for-travel" element={<TravelAgenciesPage />} />
        <Route path="/industries/web-design-for-events" element={<EventPlannersPage />} />
        <Route path="/industries/web-design-for-photographers" element={<PhotographersPage />} />
        <Route path="/industries/web-design-for-saas" element={<SaaSTechPage />} />
        <Route path="/industries/web-design-for-manufacturing" element={<ManufacturingPage />} />
        <Route path="/industries/web-design-for-logistics" element={<LogisticsTruckingPage />} />
        <Route path="/industries/web-design-for-education" element={<EducationPage />} />
        <Route path="/industries/web-design-for-nonprofits" element={<NonprofitsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<LegalPage kind="privacy" />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </>
  );
}
