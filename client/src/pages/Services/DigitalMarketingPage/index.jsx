import { Footer } from "../../../components/SiteFooter.jsx";
import { ServiceDetailPage } from "../components/ServiceDetailPage.jsx";
import { digitalMarketingContent } from "./content.js";

export function DigitalMarketingPage() {
  return <><ServiceDetailPage content={digitalMarketingContent} /><Footer /></>;
}
