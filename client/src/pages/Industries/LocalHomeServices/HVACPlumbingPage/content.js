import {
  createPricing,
  sharedProcessSteps,
} from "../../components/IndustryDetailPage.jsx";

export const hvacContent = {
  name: "HVAC & Plumbing Web Design",
  shortName: "HVAC and plumbing",
  cta: {
    eyebrow: "Need more qualified service calls?",
    title: "Help nearby customers find and call you faster.",
    copy: "Put your services, coverage area, and emergency contact options within easy reach on a fast, mobile-ready site.",
    buttonLabel: "Plan your service website",
  },
  hero: {
    eyebrow: "HVAC & Plumbing Web Design",
    before: "Web Design for ",
    accent: "HVAC & Plumbing",
    after: " Companies",
    copy: "When a system breaks, customers search for help now. We build fast, local-service websites that make it easy to call, request service, and trust your team.",
  },
  metrics: [
    { value: "2.4", label: "more service calls for Peak HVAC" },
    { value: "68%", label: "of leads from Google search" },
    { value: "24/7", label: "always-on service request capture" },
  ],
  problems: {
    title: "Why HVAC & Plumbing Websites Lose Service Calls",
    copy: "Urgent customers choose the business they can find and contact fastest. A weak site makes that harder.",
    items: [
      {
        title: "Customers Can't Reach You Quickly",
        copy: "A buried phone number or slow mobile site creates friction when a homeowner needs urgent heating, cooling, or plumbing help.",
      },
      {
        title: "Invisible in Your Service Area",
        copy: "Without location pages and local search foundations, nearby customers may find national directories before your business.",
      },
      {
        title: "No Clear Path to Book Service",
        copy: "Visitors need a simple way to describe the problem, request an estimate, and know when your team will respond.",
      },
    ],
  },
  offerings: {
    title: "Every Tool to Turn Searches Into Service Calls",
    copy: "Practical pages and conversion tools for residential HVAC and plumbing teams.",
    items: [
      {
        title: "Emergency Click-to-Call",
        copy: "Make your phone number prominent on every page, especially for urgent service requests.",
      },
      {
        title: "Service & Repair Pages",
        copy: "Explain heating, cooling, drain, water heater, and repair services with clear next steps.",
      },
      {
        title: "Service Area Pages",
        copy: "Dedicated local pages help customers find the team that serves their town or neighborhood.",
      },
      {
        title: "Estimate & Booking Forms",
        copy: "Collect service details and preferred times so your office can respond with useful context.",
      },
      {
        title: "Financing & Maintenance Plans",
        copy: "Present seasonal tune-ups, maintenance memberships, and financing options in plain language.",
      },
      {
        title: "Reviews & Credentials",
        copy: "Feature customer reviews, licenses, warranties, and certifications to build trust before the call.",
      },
    ],
  },
  process: {
    title: "From First Call to a Site That Keeps Calls Coming",
    copy: "Four clear steps with your service area and customer journey at the center.",
    steps: sharedProcessSteps,
  },
  results: {
    title: "Better Visibility. More Booked Service Calls.",
    copy: "Peak HVAC Services in Phoenix saw measurable gains after improving their local search presence and service booking experience.",
    items: [
      {
        value: "2.4",
        title: "more service calls",
        copy: "Recorded after the new site launched.",
      },
      {
        value: "68%",
        title: "leads from Google",
        copy: "Local visibility brings in valuable organic inquiries.",
      },
      {
        value: "$320K",
        title: "added revenue in year one",
        copy: "Reported in the Peak HVAC client story.",
      },
    ],
  },
  testimonial: {
    quote:
      "I was skeptical but the results speak for themselves. We're booked out 3 weeks in advance now.",
    name: "Mike R.",
    title: "Owner, Peak HVAC Services",
  },
  faq: {
    title: "Questions About HVAC & Plumbing Web Design",
    items: [
      [
        "Can customers request emergency service from the website?",
        "Yes. We can make click-to-call, emergency service details, and a fast request form easy to find on mobile.",
      ],
      [
        "Can you build pages for all of my service areas?",
        "Yes. We can create distinct location pages that accurately reflect where you work and the services available there.",
      ],
      [
        "Can the site feature maintenance plans and financing?",
        "Yes. Dedicated pages can explain membership benefits, seasonal maintenance, financing options, and the next step to enroll or ask a question.",
      ],
      [
        "Will the website work on phones?",
        "Yes. We design mobile-first with fast-loading pages, readable service details, and easy-to-tap call and booking controls.",
      ],
    ],
  },
  pricing: createPricing([
    [
      "5-page HVAC/plumbing site",
      "Service list & service areas",
      "Click-to-call & contact form",
      "Local SEO setup",
      "Mobile responsive",
      "14-day delivery",
      "30 days support",
    ],
    [
      "Up to 15 pages",
      "Separate service pages",
      "Online estimate request",
      "Maintenance plan pages",
      "Advanced local SEO",
      "30-day delivery",
      "60 days support",
    ],
    [
      "Full company website",
      "Online booking",
      "Financing & membership flows",
      "Team and technician pages",
      "Google/Meta ad setup",
      "45-day delivery",
      "90 days support",
    ],
    [
      "Custom service platform",
      "Multi-location management",
      "CRM & dispatch integrations",
      "Automated lead routing",
      "Dedicated project manager",
      "60-day delivery",
      "12 months support",
    ],
  ]),
};
