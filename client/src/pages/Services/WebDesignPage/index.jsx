import { Footer } from "../../../components/SiteFooter.jsx";
import { ServiceDetailPage } from "../components/ServiceDetailPage.jsx";
import { webDesignContent } from "./content.js";

export function WebDesignPage() {
  return <><ServiceDetailPage content={webDesignContent} /><Footer /></>;
}
