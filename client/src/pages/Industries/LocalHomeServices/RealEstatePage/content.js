import {
  createPricing,
  sharedProcessSteps,
} from "../../components/IndustryDetailPage.jsx";

export const realEstateContent = {
  name: "Real Estate Web Design",
  shortName: "Real estate",
  cta: {
    eyebrow: "Ready to win more real estate clients?",
    title: "Turn property searches into qualified conversations.",
    copy: "Showcase your listings, neighborhoods, and expertise in a property-search-ready experience that makes it easy to reach you.",
    buttonLabel: "Plan your real estate website",
  },
  hero: {
    eyebrow: "Real Estate Web Design",
    before: "Web Design for ",
    accent: "Real Estate",
    after: " Agents & Brokerages",
    copy: "Stop losing buyers to agents with better websites. We build property-search-ready, lead-generating real estate sites that rank locally and convert visitors into clients — fast.",
    primary: "Book a Free Discovery Call",
    secondary: "View Real Estate Projects",
  },
  metrics: [
    { value: "87%", label: "of buyers start their home search online" },
    { value: "340%", label: "average more leads vs. old site after launch" },
    { value: "22 days", label: "average time to first qualified lead" },
  ],
  problems: {
    title: "Why Most Real Estate Websites Fail Their Agents",
    copy: "If your website isn't generating leads daily, it's not working hard enough. Here are the three biggest issues we see with real estate sites.",
    items: [
      {
        title: "No IDX Property Search",
        copy: "Buyers leave your site the moment they can't search listings. Without IDX/MLS integration, your website sends potential clients straight to Zillow — your competitor.",
      },
      {
        title: "Generic Templates That Don't Convert",
        copy: "Off-the-shelf templates look like every other agent's site. They don't highlight your neighborhoods, your niche, or your team — so buyers have no reason to choose you.",
      },
      {
        title: "No Local SEO — Buyers Can't Find You",
        copy: "If you're not ranking for realtor and neighborhood searches in your market, you're invisible to the buyers actively looking right now.",
      },
    ],
  },
  offerings: {
    title: "Everything a Top-Producing Agent's Site Needs",
    copy: "We build lead machines for the way buyers and sellers shop for real estate in the US.",
    items: [
      {
        title: "IDX / MLS Property Search",
        copy: "MLS-connected map search, filters, saved searches, and instant email alerts keep buyers coming back.",
      },
      {
        title: "Agent Bio & Team Pages",
        copy: "Conversion-focused profiles highlight credentials and make it easy for clients to reach you.",
      },
      {
        title: "Neighborhood & Area Pages",
        copy: "Hyper-local landing pages built to rank for homes and real estate searches in the areas you serve.",
      },
      {
        title: "Lead Capture & Home Valuation",
        copy: "Strategic inquiry forms and home valuation tools turn visitors into buyer and seller leads.",
      },
      {
        title: "Virtual Tour Embeds",
        copy: "Matterport, video, and 360° tours help buyers explore listings and arrive ready to act.",
      },
      {
        title: "Reviews & Testimonials",
        copy: "Showcase real Google reviews and client stories where they build confidence.",
      },
    ],
  },
  process: {
    title: "From Strategy to Live Site in 4 Weeks",
    copy: "A proven process built for busy agents — no endless back-and-forth, no surprises.",
    steps: sharedProcessSteps,
  },
  results: {
    title: "Real Results for Real Estate Professionals",
    copy: "Our clients get measurable growth in inbound leads, local search visibility, and a website they're proud to share.",
    items: [
      {
        value: "Top 3",
        title: "Google ranking in local market",
        copy: "Many clients see first-page rankings within 90 days.",
      },
      {
        value: "340%",
        title: "Average increase in lead volume",
        copy: "Compared to their previous website or no website at all.",
      },
      {
        value: "70%+",
        title: "Real estate searches on mobile",
        copy: "Mobile-first design meets buyers where they search.",
      },
    ],
  },
  testimonial: {
    quote:
      "Within 30 days of launching my new site I had 14 buyer leads come in directly through the IDX search. My old site had a contact form that maybe got 2 inquiries a year. This is a completely different experience.",
    name: "Jennifer M.",
    title: "REALTOR®, Scottsdale, AZ",
  },
  faq: {
    title: "Questions About Real Estate Web Design",
    items: [
      [
        "Do you integrate with my MLS or IDX provider?",
        "Yes. We work with major IDX providers including iHomeFinder, Showcase IDX, IDX Broker, and Wolfnet. We configure the property search and listing updates around your market.",
      ],
      [
        "How long does it take to build a real estate website?",
        "Most sites launch in 3–5 weeks, including IDX integration, neighborhood pages, agent profiles, and lead capture. Rush timelines can be discussed during discovery.",
      ],
      [
        "Will my site rank on Google for local searches?",
        "Every site includes local SEO foundations, structured data, Google Business Profile guidance, fast load times, and city or neighborhood pages. Rankings depend on the market and typically take time to build.",
      ],
      [
        "Can I manage listings and content after launch?",
        "Yes. We use a user-friendly CMS and provide a walkthrough so you can update your bio, photos, blog, and pages independently.",
      ],
    ],
  },
  pricing: createPricing([
    [
      "5-page agent/broker site",
      "Property showcase section",
      "Contact & inquiry form",
      "Local SEO setup",
      "Mobile responsive design",
      "14-day delivery",
      "30 days support",
    ],
    [
      "Up to 15 pages",
      "IDX/MLS property search",
      "Lead capture forms",
      "Agent profile pages",
      "Advanced local SEO",
      "30-day delivery",
      "60 days support",
    ],
    [
      "Full brokerage site",
      "Unlimited listings",
      "Virtual tour integration",
      "CRM integration",
      "Google/Meta ad setup",
      "45-day delivery",
      "90 days support",
    ],
    [
      "Custom real estate platform",
      "Team management dashboard",
      "Market analytics integration",
      "Automated lead routing",
      "Dedicated project manager",
      "60-day delivery",
      "12 months support",
    ],
  ]),
};
