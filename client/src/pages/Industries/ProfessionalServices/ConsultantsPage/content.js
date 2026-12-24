import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const consultantsContent = {
  name: "Consultant & Coach Web Design",
  shortName: "consulting",
  cta: {
    eyebrow: "Ready for consistent inbound leads?",
    title: "Let's Build Your Authority Website",
    copy: "30-minute free strategy call — no obligation, just clarity on what's possible.",
    buttonLabel: "Book My Free Strategy Call",
  },
  hero: {
    eyebrow: "Consulting & Coaching Web Design",
    before: "Web Design for Consultants, Coaches & ",
    accent: "Business Advisors",
    after: "",
    copy: "Stop relying on referrals alone. A high-converting website positions you as the authority in your field and brings inbound clients to you — 24/7, across all 50 states.",
    primary: "Book a Free Strategy Call",
    secondary: "See Our Work",
  },
  metrics: [
    {
      value: "91%",
      label: "of B2B buyers research advisors online before reaching out",
    },
    {
      value: "2.6x",
      label: "avg increase in inbound inquiry leads",
    },
    {
      value: "$0",
      label: "ad spend needed with strong organic SEO",
    },
    {
      value: "21 days",
      label: "average delivery time",
    },
  ],
  problems: {
    eyebrow: "Pain Points We Solve",
    title: "Why Smart Consultants Still Struggle to Win Clients Online",
    copy: "",
    items: [
      {
        title: "No Clear Positioning or Conversion Path",
        copy: "If your homepage doesn't instantly communicate who you help and what outcome you deliver, visitors leave. Vague positioning loses clients to more clearly-marketed competitors.",
      },
      {
        title: "LinkedIn Isn't Enough for Inbound",
        copy: "Social platforms are rented land. A professional website you own is your 24/7 salesperson — collecting leads, booking calls, and building authority while you sleep.",
      },
      {
        title: "Hard to Look Premium on a Budget",
        copy: "High-end clients expect a premium web presence. Template sites undercut your credibility before you ever get on a call — costing you deals worth 10x the cost of a proper website.",
      },
    ],
  },
  offerings: {
    title: "A Website That Does the Selling Before You Pick Up the Phone",
    copy: "",
    items: [
      {
        title: "Services & Offers Pages",
        copy: "Dedicated pages for each program, retainer, or service — with outcome-focused copy that turns browsers into buyers.",
      },
      {
        title: "Calendar & Booking Integration",
        copy: "Connect Calendly, Acuity, or your preferred scheduler so prospects can book discovery calls instantly, without the back-and-forth.",
      },
      {
        title: "Testimonials & Client Logos",
        copy: "Showcase results, client names, and recognizable logos that build immediate social proof and credibility.",
      },
      {
        title: "Lead Magnet Landing Pages",
        copy: "High-converting pages for your free guide, assessment, webinar, or checklist — designed to build your email list on autopilot.",
      },
      {
        title: "Blog & Thought Leadership",
        copy: "A content hub that demonstrates your expertise, ranks on Google for your niche keywords, and nurtures leads before the first call.",
      },
      {
        title: "Speaking & Podcast Pages",
        copy: "Dedicated pages that position you as a speaker, podcast guest, or media expert — opening high-value visibility opportunities.",
      },
    ],
  },
  process: {
    title: "Four Steps to a Website That Works as Hard as You Do",
    copy: "",
    steps: [
      {
        title: "Discovery",
        copy: "We learn your methodology, ideal client profile, and the outcomes that make your work unique.",
      },
      {
        title: "Strategy",
        copy: "We map out your conversion path, messaging hierarchy, and content structure before a pixel is designed.",
      },
      {
        title: "Design & Build",
        copy: "We build a premium, fast-loading site with your brand, copy, and booking system fully integrated.",
      },
      {
        title: "Launch",
        copy: "We launch, submit to Google, and hand over a site that immediately starts attracting your ideal clients.",
      },
    ],
  },
  results: {
    title: "One New Client Can Pay for Your Website",
    copy: "The reference page describes typical client outcomes and the value of a strong organic foundation; individual results vary.",
    items: [
      {
        value: "2.6×",
        title: "More inbound leads",
        copy: "Reported within 60 days of launch.",
      },
      {
        value: "91%",
        title: "B2B buyers research online",
        copy: "Before their first contact with an advisor.",
      },
      {
        value: "$0",
        title: "Ad spend required",
        copy: "With a strong content and SEO foundation.",
      },
    ],
  },
  faq: {
    title: "Questions About Consulting & Coaching Web Design",
    items: [
      [
        "Do I need to provide my own copy and content?",
        "We guide you through a content questionnaire that pulls out everything we need to write compelling copy. You can also provide your own content — we'll refine and optimize it either way.",
      ],
      [
        "Can you help me position my services on the website?",
        "Yes. Our discovery process includes messaging strategy — we help you clarify your niche, ideal client, and unique value so the website copy converts, not just looks good.",
      ],
      [
        "Will my website rank on Google for my niche?",
        "Every site we build is optimized for your specific niche and geography. We research the exact searches your ideal clients make and build pages around those keywords so you get found organically.",
      ],
      [
        "How long does it take to build a consultant website?",
        "Most consultant and coaching websites are designed, built, and launched in 14–21 days. We move fast so you start generating leads sooner.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page consulting site",
        "Services overview",
        "Bio/credentials page",
        "Contact form",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Case studies section",
        "Methodology/process pages",
        "Speaking & media section",
        "Advanced SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full firm site",
        "Team profiles",
        "Downloadable resources",
        "Online consultation booking",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom consulting platform",
        "Thought leadership hub",
        "Multi-practice support",
        "Webinar/event integration",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Consulting Firm Website Packages",
    copy: "One-time builds and ongoing monthly plans to help consultants and advisory firms establish credibility and attract high-value clients online.",
  },
};
