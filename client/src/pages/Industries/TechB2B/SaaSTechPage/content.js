import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const saasContent = {
  name: "SaaS & Tech Web Design",
  shortName: "SaaS and tech",
  cta: {
    eyebrow: "Ready to Grow Your MRR?",
    title: "Let's Build a Website That Converts Visitors into Trial Users",
    copy: "Free 30-minute strategy call — no obligation.",
    buttonLabel: "Plan your SaaS website",
  },
  hero: {
    eyebrow: "SaaS & Tech Web Design",
    before: "Web Design for SaaS Companies & ",
    accent: "Tech Startups",
    after: "",
    copy: "Your dev team built a great product. Now let a marketing-led design team build the website that sells it. Clear messaging, fast load times, and conversion paths turn visitors into trial users and paying customers.",
    primary: "Book a Free Discovery Call",
    secondary: "See Our Work",
  },
  metrics: [
    {
      value: "3.5×",
      label: "avg increase in free trial signups after redesign",
    },
    {
      value: "Sub-2s",
      label: "page load speed — critical for SaaS conversion",
    },
    {
      value: "62%",
      label: "of SaaS buyers evaluate competitors in one sitting",
    },
    { value: "21 days", label: "average delivery time" },
  ],
  problems: {
    eyebrow: "Pain Points We Solve",
    title: "Why Your SaaS Website Isn't Converting Like It Should",
    copy: "A great product still needs clear messaging and a deliberate path from first visit to trial and paid account.",
    items: [
      {
        title: "Dev Team Built It, Not a Marketing Team",
        copy: "Technically functional doesn't mean conversion-optimized. Messaging hierarchy, social proof placement, and CTA strategy require a marketing mindset, not just code.",
      },
      {
        title: "No Clear Conversion Funnel",
        copy: "Visitors land, browse, and leave without taking action. Without a deliberate path from landing to trial to paid, you're leaving MRR on the table every single day.",
      },
      {
        title: "Hard to Explain Complex Features Simply",
        copy: "If your ICP can't understand what your product does in 5 seconds, they move on. We translate technical complexity into clear, compelling benefits.",
      },
    ],
  },
  offerings: {
    title: "Marketing-Led Websites That Grow Your MRR",
    copy: "Present your product in customer language and guide each buyer toward the right next action.",
    items: [
      {
        title: "Features & Benefits Pages",
        copy: "Benefit-led feature pages that connect your capabilities to the real outcomes your customers care about — revenue, time saved, risk reduced.",
      },
      {
        title: "Pricing Page with Toggle",
        copy: "Monthly/annual toggle, clear tier comparisons, feature tables, and FAQs — designed to reduce friction and accelerate purchase decisions.",
      },
      {
        title: "Customer Story Pages",
        copy: "Compelling case studies and customer testimonials organized by industry and use case — the most powerful conversion tool for any SaaS product.",
      },
      {
        title: "Free Trial & Demo CTAs",
        copy: "Strategically placed trial and demo CTAs throughout the site, designed to capture intent at the right moment in the buyer's journey.",
      },
      {
        title: "Integration Pages",
        copy: "Pages showcasing your integrations with popular tools (Slack, Salesforce, HubSpot, etc.) that boost perceived value and expand your SEO footprint.",
      },
      {
        title: "Blog & SEO Content Hub",
        copy: "A high-quality blog that ranks for your ICP's search terms, builds authority, and brings organic trial signups month after month.",
      },
    ],
  },
  process: {
    title: "Strategy First, Then Build",
    copy: "We understand your funnel and audience before designing the experience.",
    steps: [
      {
        title: "Discovery",
        copy: "We audit your current funnel, identify conversion leaks, and map your ICP's decision-making journey.",
      },
      {
        title: "Strategy",
        copy: "We define your messaging hierarchy, conversion path, and content structure before designing a single page.",
      },
      {
        title: "Build",
        copy: "We design and develop a fast, conversion-focused website with analytics and A/B testing foundations built in.",
      },
      {
        title: "Launch",
        copy: "We launch, monitor conversion metrics, and iterate in the first 30 days to maximize trial signups.",
      },
    ],
  },
  results: {
    eyebrow: "Why It Matters",
    title: "Your Website Is Your #1 Sales Rep",
    copy: "In SaaS, your website works 24/7 across all time zones. A 1% improvement in conversion rate at 10,000 monthly visitors can mean dozens of additional trials per month. We focus relentlessly on clarity, speed, and trust signals — the three factors that move SaaS buyers from consideration to signup.",
    items: [
      {
        value: "Message",
        title: "Market Fit",
        copy: "We write and design for your specific ICP — not generic SaaS copy that could apply to any product.",
      },
      {
        value: "Performance",
        title: "First Build",
        copy: "Sub-2 second load times, Core Web Vitals optimized, and mobile-perfect for every device.",
      },
      {
        value: "SEO",
        title: "Driven Growth",
        copy: "Category pages, comparison pages, and use-case landing pages that attract high-intent organic traffic.",
      },
    ],
  },
  faq: {
    title: "SaaS Website Design Questions",
    items: [
      [
        "Can you work with our existing brand guidelines?",
        "Absolutely. We work within your established brand system or help you refine it as part of the project. We also handle dark/light mode variants for modern SaaS aesthetics.",
      ],
      [
        "Do you integrate with our analytics and CRM tools?",
        "Yes — we wire up GA4, Segment, HubSpot, Intercom, Mixpanel, and other common tools so you have full visibility into visitor behavior and conversion from day one.",
      ],
      [
        "Can you build landing pages for paid ads campaigns?",
        "Yes. We regularly build dedicated landing pages optimized for Google Ads, LinkedIn, and other paid channels with fast load times and stripped navigation to maximize conversion rates.",
      ],
      [
        "How do you approach messaging for complex products?",
        "We start with your ICP's language — the words your best customers use to describe their problem. We build the messaging from their perspective, not your product's feature list, so it immediately resonates.",
      ],
    ],
  },
  pricing: createPricing([
    [
      "5-page SaaS site",
      "Features overview",
      "Pricing page",
      "Sign-up CTA",
      "Technical SEO setup",
      "14-day delivery",
      "30 days support",
    ],
    [
      "Up to 15 pages",
      "Use-case landing pages",
      "Customer case studies",
      "Comparison pages",
      "Advanced technical SEO",
      "30-day delivery",
      "60 days support",
    ],
    [
      "Full SaaS marketing site",
      "Interactive product demos",
      "Integration directory",
      "Knowledge base setup",
      "Google/Meta ad setup",
      "45-day delivery",
      "90 days support",
    ],
    [
      "Custom SaaS platform site",
      "Multi-product architecture",
      "Partner/developer portal",
      "Localization & multilingual",
      "Dedicated project manager",
      "60-day delivery",
      "12 months support",
    ],
  ]),
};
