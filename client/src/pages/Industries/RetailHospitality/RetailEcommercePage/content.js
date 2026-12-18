import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const retailContent = {
  name: "Retail & E-Commerce Web Design",
  shortName: "retail",
  cta: {
    eyebrow: "Ready to turn more browsers into buyers?",
    title: "Make every step from product discovery to checkout easier.",
    copy: "We will shape a clear, mobile-friendly shopping experience that helps customers find products and complete their purchase.",
    buttonLabel: "Plan your online store",
  },
  hero: {
    eyebrow: "Retail & E-Commerce Web Design",
    before: "Web Design for ",
    accent: "Retail & E-Commerce",
    after: " Businesses",
    copy: "Make it easy for shoppers to discover your products, trust your brand, and complete their purchase. We build retail websites that connect your catalog, store, and customer experience.",
    primary: "Book a Free Discovery Call",
    secondary: "Explore Our Work",
  },
  metrics: [
    { value: "Discover", label: "help shoppers find the right products" },
    { value: "Shop", label: "a clear product and checkout experience" },
    { value: "Return", label: "keep customers connected to your brand" },
  ],
  problems: {
    eyebrow: "Common Retail Website Challenges",
    title: "Turn browsing into a better shopping experience",
    copy: "Retail customers expect useful product details, simple checkout, and a consistent experience whether they shop on a phone or in person.",
    items: [
      {
        title: "Products Are Difficult to Find",
        copy: "A confusing catalog, weak filters, or unclear categories make it harder for shoppers to locate what they came to buy.",
      },
      {
        title: "Checkout Creates Too Much Friction",
        copy: "Slow pages, unclear shipping details, or too many checkout steps can cause customers to abandon a purchase.",
      },
      {
        title: "Online and In-Store Experiences Feel Disconnected",
        copy: "Customers need clear store details, inventory context, promotions, and consistent brand information across channels.",
      },
    ],
  },
  offerings: {
    title: "A Retail Website Built Around Your Products",
    copy: "Give customers a clear path from product discovery through purchase, pickup, and repeat business.",
    items: [
      {
        title: "Online Store & Product Catalog",
        copy: "Organize product categories, collections, variants, and search so shoppers can browse with ease.",
      },
      {
        title: "Product Detail Pages",
        copy: "Present product photography, descriptions, specifications, availability, and related items clearly.",
      },
      {
        title: "Secure Checkout & Payments",
        copy: "Connect payment providers and streamline checkout, shipping, and order confirmation steps.",
      },
      {
        title: "Inventory & Store Information",
        copy: "Help shoppers understand product availability, pickup options, store locations, and hours.",
      },
      {
        title: "Promotions & Customer Accounts",
        copy: "Feature current offers and connect customer accounts, loyalty tools, or email signup where useful.",
      },
      {
        title: "Analytics & Search Foundations",
        copy: "Build a fast, mobile-friendly store with product metadata, analytics, and technical SEO foundations.",
      },
    ],
  },
  process: {
    title: "From Product Catalog to a Store Ready to Sell",
    copy: "A focused process that aligns your brand, catalog, and commerce tools before launch.",
    steps: [
      {
        title: "Discovery",
        copy: "We learn about your products, customers, sales channels, fulfillment, and the systems you already use.",
      },
      {
        title: "Design",
        copy: "We shape a branded shopping experience with clear category navigation and product presentation.",
      },
      {
        title: "Develop",
        copy: "We build your storefront, configure catalog structure, and connect supported payment and fulfillment tools.",
      },
      {
        title: "Launch",
        copy: "We test the shopping flow across devices, review analytics, and prepare your team to manage products.",
      },
    ],
  },
  results: {
    title: "A Store Experience That Supports Every Sale",
    copy: "A well-organized retail site helps customers move through the decisions that lead to checkout and return visits.",
    items: [
      {
        value: "Find",
        title: "Products with less effort",
        copy: "Clear categories, filters, and product details help shoppers compare.",
      },
      {
        value: "Buy",
        title: "With a simpler checkout",
        copy: "A focused checkout flow supports confident purchases on any device.",
      },
      {
        value: "Connect",
        title: "Online and in-store",
        copy: "Store details and pickup options are easy for customers to access.",
      },
    ],
  },
  faq: {
    title: "Retail & E-Commerce Website Questions",
    items: [
      [
        "Can you build an online store for our products?",
        "Yes. We can build a product catalog and storefront sized to your range, sales model, and commerce platform.",
      ],
      [
        "Can the site connect to our existing inventory or POS system?",
        "We can review available connectors and APIs for your existing system during discovery, then confirm which integrations fit the project scope.",
      ],
      [
        "Can customers choose shipping or local pickup?",
        "Yes. We can configure supported fulfillment options such as shipping, local pickup, and store details based on your platform.",
      ],
      [
        "Will our team be able to update products after launch?",
        "Yes. We build on an editable commerce platform and provide a handoff so your team can manage products, pricing, and content.",
      ],
    ],
  },
  pricing: createPricing([
    [
      "5-page retail site",
      "Store or product showcase",
      "Product categories",
      "Contact & location details",
      "Local SEO setup",
      "14-day delivery",
      "30 days support",
    ],
    [
      "Up to 15 pages",
      "Online product catalog",
      "Product detail pages",
      "Checkout setup",
      "Advanced SEO",
      "30-day delivery",
      "60 days support",
    ],
    [
      "Full online store",
      "Payment gateway integration",
      "Inventory management",
      "Product filtering",
      "Order management tools",
      "45-day delivery",
      "90 days support",
    ],
    [
      "Custom commerce platform",
      "Advanced commerce integrations",
      "Multi-location support",
      "Custom sales workflows",
      "Dedicated project manager",
      "60-day delivery",
      "12 months support",
    ],
  ]),
};
