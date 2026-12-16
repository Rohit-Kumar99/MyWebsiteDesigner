import { Footer } from "../../../components/SiteFooter.jsx";
import { ServiceDetailPage } from "../components/ServiceDetailPage.jsx";
import { aiSolutionsContent } from "./content.js";

export function AISolutionsPage() {
  return <><ServiceDetailPage content={aiSolutionsContent} /><Footer /></>;
}
