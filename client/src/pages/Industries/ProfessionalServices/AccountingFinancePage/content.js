import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const accountingContent = {
  name: "Accounting & Finance Web Design",
  shortName: "accounting and finance",
  cta: {
    eyebrow: "Ready to grow your firm?",
    title: "Let's Build an Accounting Website That Fills Your Calendar",
    copy: "Free 30-minute discovery call. We'll review your current site, identify your top growth opportunities, and outline exactly what we'd build for your firm.",
    buttonLabel: "Book Your Free Discovery Call",
  },
  hero: {
    eyebrow: "Accounting Firm Web Design",
    before: "Web Design for ",
    accent: "Accounting Firms",
    after: " & Financial Advisors",
    copy: "Win more tax clients, bookkeeping retainers, and financial advisory relationships with a site that positions your firm as the trusted authority in your market.",
    primary: "Book a Free Discovery Call",
  },
  metrics: [
    {
      value: "68%",
      label: "of clients choose their CPA based on an online search",
    },
    {
      value: "210%",
      label: "average increase in consultation bookings after redesign",
    },
    {
      value: "80+",
      label: "US accounting and financial advisory firms trust our work",
    },
  ],
  problems: {
    eyebrow: "Common Problems We Solve",
    title: "Why Accounting Firm Websites Miss the Mark",
    copy: "Most CPA and accounting firm websites are either invisible on Google or fail to convert visitors once they arrive. Here's what we fix.",
    items: [
      {
        title: "No service pages optimized for tax and accounting searches",
        copy: 'People search "CPA near me" or "small business bookkeeping [city]" — not your firm name. Without dedicated service pages built around these terms, you simply don\'t appear in the results that matter.',
      },
      {
        title: "Outdated look hurts credibility before a word is read",
        copy: "You're asking people to trust you with their finances. An old, cluttered website signals that your firm isn't detail-oriented — costing you clients before they read a single word about your services.",
      },
      {
        title: "No lead capture system for tax season",
        copy: "Tax season is a 10-week sprint. If your site has no way to capture and queue inbound leads — contact forms, booking widgets, newsletter signups — you're leaving money on the table during your busiest period.",
      },
    ],
  },
  offerings: {
    title: "Every Page Your Accounting Firm Needs to Grow",
    copy: "From tax season lead capture to year-round referral traffic, we build accounting firm websites that work harder than any billboard or paid ad.",
    items: [
      {
        title: "Service Pages (Tax, Bookkeeping, Payroll)",
        copy: "Dedicated landing pages for each service you offer — each optimized for the specific search terms your ideal clients type into Google.",
      },
      {
        title: "Secure Client Portal Link",
        copy: "A clean, branded entry point to your document-sharing portal — integrated directly into your navigation so clients never feel confused about where to go.",
      },
      {
        title: "Team Profile Pages",
        copy: "Individual bios for each CPA and advisor — credentials, specializations, and a professional photo that puts a face on your firm and builds trust before a call is made.",
      },
      {
        title: "Industry-Specific Service Pages",
        copy: "Targeted pages for the industries you serve — restaurants, real estate, e-commerce, nonprofits — each capturing search traffic from those specific verticals.",
      },
      {
        title: "Tax Deadline Calendar",
        copy: "An annually updated tax deadline resource page that drives recurring organic traffic and establishes your firm as the go-to educational resource in your market.",
      },
      {
        title: "Newsletter Signup",
        copy: "Email list capture for tax tips, deadlines, and financial planning guides — turning one-time visitors into a long-term audience that feeds your referral pipeline.",
      },
      {
        title: "CPA Badge Display",
        copy: "Prominent, correctly formatted display of your CPA licenses, AICPA membership, and state society credentials — signaling legitimacy at a glance.",
      },
      {
        title: "Blog & Financial Resources",
        copy: "A clean, SEO-structured blog for publishing tax guides, business tips, and financial checklists that drive search traffic every month of the year.",
      },
    ],
  },
  process: {
    title: "How We Build Your Accounting Firm Website",
    copy: "A structured four-step process keeps projects on time, on budget, and aligned with your firm's growth goals.",
    steps: [
      {
        title: "Discovery",
        copy: "We audit your current site, map out your service offerings, identify your target client profile, and research local keyword opportunities.",
      },
      {
        title: "Design",
        copy: "Custom design mockups that reflect your firm's professionalism — reviewed and refined with you until every detail is right.",
      },
      {
        title: "Develop",
        copy: "Full build with on-page SEO, client portal integration, contact forms, and mobile optimization — tested across all major browsers and devices.",
      },
      {
        title: "Launch",
        copy: "We handle DNS migration, Google Search Console setup, and provide a training session so your team can update content independently.",
      },
    ],
  },
  results: {
    title: "What Accounting Firms See After Launch",
    copy: "Reference outcomes across accounting and financial advisory clients within six months of launch.",
    items: [
      {
        value: "68%",
        title: "Choose a CPA online",
        copy: "Clients select their accounting firm based on online research.",
      },
      {
        value: "210%",
        title: "More consultations",
        copy: "Average increase in inbound consultation requests.",
      },
      {
        value: "80+",
        title: "US firms served",
        copy: "Accounting and financial advisory firms across the country.",
      },
    ],
  },
  faq: {
    title: "Question About Accounting Web Design",
    items: [
      [
        "Can you help us capture more leads during tax season?",
        "Absolutely. We build dedicated tax season landing pages with lead forms, appointment schedulers, and email capture — all optimized to handle a surge in traffic from January through April. Leads are routed directly to your inbox or CRM in real time.",
      ],
      [
        "Do you integrate with accounting software portals like ShareFile or TaxDome?",
        "Yes. We build clean, branded portal links into your navigation and home page so clients always know where to log in or upload documents. We work with ShareFile, TaxDome, Canopy, and most other commonly used client portal platforms.",
      ],
      [
        "How long does the project take from kickoff to launch?",
        "Typical accounting firm website projects take 4 to 6 weeks. If you have an upcoming tax season deadline, mention it during discovery — we can prioritize scheduling to ensure you're live in time to capture that traffic surge.",
      ],
      [
        "Will my team be able to update the site without a developer?",
        "Yes. We build on a CMS (typically WordPress or Webflow) with a user-friendly editing interface. After launch we provide a training session and documentation so you can update service pages, blog posts, and team bios on your own without touching any code.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page accounting firm site",
        "Services overview",
        "CPA bio page",
        "Contact form",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Services by category",
        "Tax deadline calendar",
        "Team profiles + client resources",
        "Advanced local SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full firm website",
        "Secure client portal",
        "Appointment booking",
        "Resource library",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom accounting platform",
        "Secure document portal",
        "Multi-partner firm support",
        "Workflow automation",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Accounting Firm Website Packages",
    copy: "One-time builds and ongoing monthly plans to help CPAs, bookkeepers, and accounting firms attract and retain clients online.",
  },
};
