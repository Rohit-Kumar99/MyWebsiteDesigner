import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const architectsContent = {
  name: "Architecture & Design Web Design",
  shortName: "architecture and design",
  cta: {
    eyebrow: "Ready to attract premium clients?",
    title: "Let's Build a Website as Refined as Your Work",
    copy: "Book a free 30-minute strategy call — no obligation.",
    buttonLabel: "Book My Free Strategy Call",
  },
  hero: {
    eyebrow: "Architecture & Design Web Design",
    before: "Web Design for Architects, Interior Designers & ",
    accent: "Design Studios",
    after: "",
    copy: "Your portfolio is your most powerful sales tool. We build websites that showcase your work with stunning clarity, attract premium clients, and position your studio as the definitive choice in your market.",
    primary: "Book a Free Strategy Call",
    secondary: "See Our Work",
  },
  metrics: [
    {
      value: "82%",
      label: "of design clients review portfolio online before contact",
    },
    {
      value: "3.8x",
      label: "avg increase in premium client inquiries",
    },
    {
      value: "Top 3",
      label: "avg Google ranking for local design searches",
    },
    {
      value: "21 days",
      label: "average delivery time",
    },
  ],
  problems: {
    eyebrow: "Pain Points We Solve",
    title: "Why Great Designers Lose Clients to Inferior Competitors",
    copy: "",
    items: [
      {
        title: "Portfolio Looks Generic on Template Sites",
        copy: "Squarespace and Wix templates don't do justice to your work. When your portfolio looks like everyone else's, premium clients assume your work does too.",
      },
      {
        title: "No Project Inquiry System",
        copy: "Without a structured inquiry form that qualifies budget, scope, and timeline, you waste time on calls with clients who aren't a fit — or worse, miss the ones who are.",
      },
      {
        title: "Hard to Attract High-Value Clients",
        copy: "Luxury residential or commercial clients search very specifically. If your site doesn't speak their language and rank for their search terms, they never find you.",
      },
    ],
  },
  offerings: {
    title: "Every Element Your Design Studio Website Needs",
    copy: "",
    items: [
      {
        title: "Visual Project Portfolio",
        copy: "Full-screen, immersive project galleries with high-resolution images, before/after comparisons, and project specs that wow potential clients.",
      },
      {
        title: "Project Case Studies",
        copy: "Deep-dive project pages with the story behind each design — challenge, solution, and result — that demonstrate your process and expertise.",
      },
      {
        title: "Project Inquiry Form",
        copy: "A structured intake form that qualifies leads by project type, budget range, and timeline — so you only spend time on clients who are a true fit.",
      },
      {
        title: "Studio & Team Bio",
        copy: "Introduce your principals, designers, and firm story in a way that builds personal connection and trust with high-value residential and commercial clients.",
      },
      {
        title: "Awards & Press Section",
        copy: "Showcase your AIA awards, publications in design magazines, and media features to instantly elevate your studio's perceived prestige.",
      },
      {
        title: "Instagram Feed Integration",
        copy: "Live Instagram feed embedded on your site keeps visual content fresh and bridges your social following with your professional web presence.",
      },
    ],
  },
  process: {
    title: "From Vision to a Website That Reflects Your Craft",
    copy: "",
    steps: [
      {
        title: "Discovery",
        copy: "We study your portfolio, your ideal client profile, and the aesthetic direction that defines your studio.",
      },
      {
        title: "Design",
        copy: "We craft a bespoke design system that complements — never competes with — your architectural work.",
      },
      {
        title: "Build",
        copy: "We develop your site with fast image loading, SEO structure, and a polished inquiry system.",
      },
      {
        title: "Launch",
        copy: "We launch and optimize for local and niche design searches so premium clients find you first.",
      },
    ],
  },
  results: {
    title: "A Website That Attracts High-Value Project Inquiries",
    copy: "A strong portfolio experience makes your online presence match the quality of your work.",
    items: [
      {
        value: "3.8×",
        title: "More premium inquiries",
        copy: "Reported for higher-budget residential and commercial projects.",
      },
      {
        value: "82%",
        title: "Clients research online first",
        copy: "Before making initial contact with a design firm.",
      },
      {
        value: "Top 3",
        title: "Local search rankings",
        copy: "For targeted city and niche keywords in reported results.",
      },
    ],
  },
  faq: {
    title: "Architecture & Design Website Questions",
    items: [
      [
        "Can you handle large, high-resolution project photos?",
        "Absolutely. We optimize all images for web performance without compromising visual quality. Your portfolio will look stunning and load fast on every device and connection speed.",
      ],
      [
        "Will the design of my website reflect my studio's aesthetic?",
        "Yes — unlike templates, every site we build is custom to your brand. We'll match your studio's visual identity, typographic choices, and overall tone so the website feels like an extension of your work.",
      ],
      [
        "Can I update my portfolio myself after launch?",
        "Yes. We build on platforms that allow easy content management so you can add new projects, update bios, and make changes without needing a developer. We also provide a brief training session.",
      ],
      [
        "Do you work with solo designers and large firms?",
        "We work with everyone from solo architects and independent interior designers to established multi-partner firms across all 50 states. Our pricing scales accordingly.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page architecture site",
        "Portfolio gallery",
        "Services overview",
        "Contact form",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Expanded project gallery",
        "Design process pages",
        "Team profiles + awards",
        "Advanced SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full studio site",
        "3D/virtual project showcase",
        "Client portal",
        "Awards & press section",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom architecture platform",
        "Project management portal",
        "BIM/3D rendering showcase",
        "Multi-studio support",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Architecture Firm Website Packages",
    copy: "One-time builds and ongoing monthly plans designed to showcase architectural work and attract premium project inquiries.",
  },
};
