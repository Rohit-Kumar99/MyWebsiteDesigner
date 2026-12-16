import { Footer } from "../../../components/SiteFooter.jsx";
import { ServiceDetailPage } from "../components/ServiceDetailPage.jsx";
import { webDevelopmentContent } from "./content.js";

export function WebDevelopmentPage() {
  return <><ServiceDetailPage content={webDevelopmentContent} /><Footer /></>;
}
