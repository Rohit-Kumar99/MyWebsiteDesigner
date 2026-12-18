import { createPricing, sharedProcessSteps } from "../../components/IndustryDetailPage.jsx";

export const autoDealersContent = {
  name: "Auto Dealer Web Design", shortName: "auto dealership",
  cta: {
    eyebrow: "Ready to bring more buyers to your dealership?",
    title: "Make it easier for shoppers to find their next vehicle.",
    copy: "Showcase inventory, financing options, and test-drive requests in one fast, trusted experience.",
    buttonLabel: "Plan your dealership website",
  },
  hero: { eyebrow: "Auto Dealer Web Design", before: "Web Design for ", accent: "Auto Dealers", after: " & Dealerships", copy: "Put your inventory in front of local buyers with a dealership website that loads fast, showcases vehicles clearly, and turns browsing into test drives." },
  metrics: [{ value: "Inventory", label: "available to browse beyond showroom hours" }, { value: "Finance", label: "information in the shopping journey" }, { value: "Test drives", label: "easy to request online" }],
  problems: { title: "Why Dealership Websites Lose Buyers", copy: "Car shoppers compare inventory and financing online before they visit. Your website needs to help them choose you.", items: [
    { title: "Inventory Is Hard to Browse", copy: "Cluttered listings, weak filters, or outdated availability make it difficult for shoppers to find the right vehicle." }, { title: "No Clear Route to a Test Drive", copy: "When vehicle pages lack a visible inquiry or appointment action, interested shoppers may move on to another dealer." }, { title: "The Site Doesn't Build Buyer Confidence", copy: "Incomplete vehicle details and hidden dealership information leave buyers unsure about the next step." },
  ] },
  offerings: { title: "A Better Online Showroom for Your Dealership", copy: "Inventory, financing, and lead capture work together to move shoppers from browsing to the lot.", items: [
    { title: "Searchable Vehicle Inventory", copy: "Present vehicles with clear photos, specs, pricing, and useful search filters." }, { title: "Vehicle Detail Pages", copy: "Give each listing a focused page with key features and a direct inquiry action." }, { title: "Trade-In & Finance Forms", copy: "Capture purchase intent with trade-in valuation and financing inquiry forms." }, { title: "Test Drive Scheduling", copy: "Let shoppers request a test drive or contact your team about a specific vehicle." }, { title: "New & Used Vehicle Pages", copy: "Organize new, pre-owned, certified, and specialty inventory for easier discovery." }, { title: "Reviews & Dealer Information", copy: "Highlight customer reviews, location details, hours, and dealership credentials." },
  ] },
  process: { title: "From Your Lot to a Better Digital Showroom", copy: "A clear four-step approach shaped around your inventory and sales workflow.", steps: sharedProcessSteps },
  results: { title: "A Website That Supports the Sales Floor", copy: "We make it easier for shoppers to find inventory, ask questions, and take their next step with your team.", items: [{ value: "24/7", title: "inventory visibility", copy: "Your vehicles can be explored beyond showroom hours." }, { value: "Faster", title: "buyer inquiry routing", copy: "Forms can identify the vehicle and question behind each lead." }, { value: "Mobile", title: "shopping built for phones", copy: "Vehicle details stay easy to compare on the go." }] },
  faq: { title: "Questions About Auto Dealer Web Design", items: [
    ["Can the site connect to our inventory system?", "We can connect compatible inventory feeds or structure vehicle listings around your dealership's workflow. We confirm the provider and integration scope during discovery."], ["Can shoppers schedule test drives online?", "Yes. We can add test drive request forms tied to individual vehicle pages and route inquiries to the right team."], ["Can we promote financing and trade-ins?", "Yes. Financing information and trade-in inquiry paths can be built into the site and vehicle browsing flow."], ["Can our team update inventory after launch?", "We can build a manageable CMS or connect a compatible inventory feed, then walk your team through the update process."],
  ] },
  pricing: createPricing([["5-page dealership site", "Vehicle showcase", "Contact & inquiry form", "Local SEO setup", "Mobile responsive design", "14-day delivery", "30 days support"], ["Up to 15 pages", "Searchable inventory", "Vehicle detail pages", "Test drive request forms", "Advanced local SEO", "30-day delivery", "60 days support"], ["Full dealership website", "Inventory feed integration", "Finance & trade-in forms", "CRM lead routing", "Google/Meta ad setup", "45-day delivery", "90 days support"], ["Custom dealership platform", "Multi-location inventory", "DMS/CRM integration", "Automated lead workflows", "Dedicated project manager", "60-day delivery", "12 months support"]]),
};
