import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const retailContent = {
  name: "Retail & E-Commerce Web Design",
  shortName: "retail",
  cta: {
    eyebrow: "Ready to sell more online?",
    title: "Let's build the retail website your brand deserves",
    copy: "Book a free 30-minute discovery call. We'll audit your current site, map out your growth opportunity, and give you a no-pressure proposal.",
    buttonLabel: "Book a Discovery Call — It's Free",
  },
  hero: {
    eyebrow: "Retail & E-Commerce Web Design",
    before: "Web Design for Retail Stores & ",
    accent: "E-Commerce Brands",
    after: "",
    copy: "We build high-converting online stores for US retailers that turn browsers into buyers — from Shopify storefronts to custom WooCommerce shops built to compete and win.",
    primary: "Get a Free Retail Site Audit",
    secondary: "Explore Our Work",
  },
  metrics: [
    { value: "3.2×", label: "Average conversion lift for our retail clients" },
    { value: "200+", label: "US retail & e-commerce sites launched" },
    { value: "48hr", label: "Discovery-to-proposal turnaround" },
    { value: "98%", label: "Client satisfaction rate" },
  ],
  problems: {
    eyebrow: "Why Retailers Come to Us",
    title: "Your store deserves more than a cookie-cutter template",
    copy: "US retail is fierce. Customers judge your brand in seconds — an outdated or slow site sends them straight to a competitor. Here's what we hear most from retail owners before they partner with us.",
    items: [
      {
        title: "In-store sales are dropping & there's no strong online channel",
        copy: "Foot traffic is down across the board. Without a polished e-commerce presence, you're leaving revenue on the table every single day while your competitors capture it online.",
      },
      {
        title: "No online store — or the one you have barely functions",
        copy: "Whether it's a Shopify theme nobody configured properly or a DIY site that loads in 6 seconds, a broken buying experience costs you sales you'll never know you lost.",
      },
      {
        title: "Can't compete with Amazon without a great site",
        copy: "You don't need Amazon's budget to compete — you need a brand story, a frictionless checkout, and product pages that convert. That's exactly what we deliver for independent retailers.",
      },
    ],
  },
  offerings: {
    title: "Everything your retail store needs online",
    copy: "From your homepage to your checkout flow, we design and develop every page your customers interact with — built for speed, conversion, and your brand.",
    items: [
      {
        title: "Shopify & WooCommerce Stores",
        copy: "Custom-built storefronts on the platforms US retailers trust most. We handle theme customization, app integrations, and performance optimization from day one.",
      },
      {
        title: "High-Converting Product Pages",
        copy: "Product pages engineered with persuasive copy layouts, trust signals, image galleries, reviews, and clear CTAs that drive add-to-cart actions.",
      },
      {
        title: "Category Navigation & Filtering",
        copy: "Intuitive category structures and faceted filtering that help customers find what they want fast — reducing bounce rates and increasing average order value.",
      },
      {
        title: "Cart & Checkout Optimization",
        copy: "Streamlined one-page checkout flows with trust badges, multiple payment options, and abandoned cart recovery integrations to recapture lost sales.",
      },
      {
        title: "Loyalty & Rewards Pages",
        copy: "Custom loyalty program landing pages that communicate your rewards structure clearly and motivate repeat purchases from your existing customer base.",
      },
      {
        title: "Gift Cards, Sale & Promo Pages",
        copy: "Seasonal landing pages, gift card purchase flows, and promotional campaign pages designed to drive urgency and maximize holiday and event revenue.",
      },
    ],
  },
  process: {
    title: "From discovery to a store that sells",
    copy: "We follow a proven 4-step process that keeps you in the loop and delivers a finished store on time, every time.",
    steps: [
      {
        title: "Discovery",
        copy: "We learn your brand, target customer, product catalog, and competitive landscape. We audit your current site (if you have one) and identify the highest-impact opportunities.",
      },
      {
        title: "Design",
        copy: "Our designers create high-fidelity mockups of your store's key pages — homepage, category, product, and checkout — tailored to your brand and optimized for conversion.",
      },
      {
        title: "Develop",
        copy: "We build your store on Shopify or WooCommerce, integrating inventory, payments, shipping, reviews, and analytics. Every page is tested on mobile, tablet, and desktop.",
      },
      {
        title: "Launch",
        copy: "We handle the technical launch, train your team on managing the store, and provide 30 days of post-launch support so you can sell with confidence from day one.",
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
    title: "Retail web design questions answered",
    items: [
      [
        "Shopify or WooCommerce — which platform is right for my retail store?",
        "Shopify is our top recommendation for most US retailers — it's fully hosted, PCI-compliant out of the box, and scales effortlessly. WooCommerce on WordPress is a strong choice if you need deep customization, already have a WordPress site, or want to avoid monthly platform fees. We'll recommend the right fit after your discovery call based on your catalog size, budget, and long-term goals.",
      ],
      [
        "How long does it take to build a retail e-commerce site?",
        "Most retail projects take 6–10 weeks from kickoff to launch, depending on catalog size and the number of custom features required. We provide a precise timeline after our discovery call. Rush timelines are available for seasonal launches.",
      ],
      [
        "Can you migrate my existing store to a new platform?",
        "Absolutely. We handle full platform migrations including product data, customer records, order history, and SEO URL structures. We've migrated stores from Wix, Squarespace, BigCommerce, Magento, and legacy custom builds with zero data loss and maintained search rankings throughout.",
      ],
      [
        "Will my store be optimized for mobile shoppers?",
        "Yes — mobile-first design is non-negotiable for us. Over 70% of US e-commerce traffic is mobile, so every store we build is designed on mobile first and then scaled up. We test on real devices across iOS and Android before every launch.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page retail site",
        "Product showcase section",
        "Store hours & location",
        "Contact form",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Product catalog",
        "Promo/sale pages",
        "Loyalty program info",
        "Advanced local SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full e-commerce store",
        "Payment gateway",
        "Inventory sync",
        "Product filtering & search",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom retail platform",
        "POS integration",
        "Multi-store management",
        "Automated inventory",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Retail Website Packages",
    copy: "One-time builds and ongoing monthly plans for brick-and-mortar retailers and online stores ready to grow their customer base.",
  },
};
