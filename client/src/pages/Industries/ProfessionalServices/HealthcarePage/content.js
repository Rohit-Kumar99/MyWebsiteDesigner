import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const healthcareContent = {
  name: "Healthcare Web Design",
  shortName: "healthcare",
  cta: {
    eyebrow: "Ready to grow your practice?",
    title: "Let's Build a Healthcare Website That Patients Trust",
    copy: "Free 30-minute discovery call. We'll review your current site and show you exactly what a purpose-built healthcare website would mean for your new patient volume.",
    buttonLabel: "Book Your Free Discovery Call",
  },
  hero: {
    eyebrow: "Web Design for Healthcare",
    before: "Web Design for ",
    accent: "Medical Practices",
    after: " & Healthcare Providers",
    copy: "Help patients find your practice, understand your services, and book appointments online — all with a HIPAA-aware design built specifically for US healthcare providers.",
    primary: "Book a Free Discovery Call",
  },
  metrics: [
    {
      value: "80%",
      label: "of patients look up providers and reviews online before visiting",
    },
    {
      value: "3.3x",
      label: "average increase in new patient appointment bookings",
    },
    {
      value: "100%",
      label: "HIPAA-aware design and vendor agreements on all builds",
    },
  ],
  problems: {
    eyebrow: "Common Problems We Solve",
    title: "Where Healthcare Websites Fall Short",
    copy: "Patients expect a seamless digital experience long before they step through your door. Here's where most medical practice websites fail them — and you.",
    items: [
      {
        title: "HIPAA-aware design is complex and easy to get wrong",
        copy: "Contact forms, appointment requests, and patient intake processes must be handled carefully. Most general web designers don't understand the compliance requirements — leaving practices exposed to risk without realizing it.",
      },
      {
        title: "No online appointment booking",
        copy: "Patients increasingly expect to book appointments online — especially after hours when your front desk isn't available. Without self-scheduling, you lose prospective patients to practices that offer it.",
      },
      {
        title:
          "Patients can't find basic information about services or doctors",
        copy: "When someone can't find your accepted insurance, office hours, or information about your providers within 30 seconds, they leave — and book with someone else. Clarity is care.",
      },
    ],
  },
  offerings: {
    title: "Every Feature Your Practice Website Needs",
    copy: "A healthcare website that serves patients clearly, ranks in local searches, and supports your staff — not frustrates them.",
    items: [
      {
        title: "Online Appointment Booking",
        copy: "Self-scheduling integrated directly into your website — synced with your EHR or calendar so new patients can book 24/7 without calling the front desk.",
      },
      {
        title: "Provider & Doctor Profiles",
        copy: "Individual pages for each physician and provider — photo, credentials, specialties, and languages spoken — helping patients choose their provider with confidence.",
      },
      {
        title: "Services by Specialty",
        copy: "Individual service pages for each specialty and condition you treat — each optimized for the searches patients actually use when looking for care in your area.",
      },
      {
        title: "Patient Portal Link",
        copy: "A clearly branded patient portal access point — prominently featured in your navigation so established patients can log in, request refills, and view results without confusion.",
      },
      {
        title: "Insurance Info Pages",
        copy: "A dedicated, easy-to-scan page listing every insurance plan you accept — reducing front-desk phone calls and giving patients immediate clarity before they book.",
      },
      {
        title: "Location & Hours",
        copy: "All locations, hours, phone numbers, and parking details in one place — with embedded Google Maps and schema markup so patients find you in local search results.",
      },
      {
        title: "New Patient Forms",
        copy: "Digital new patient intake forms patients can complete before their visit — reducing wait times, reducing staff burden, and improving the patient experience from day one.",
      },
      {
        title: "HIPAA-Aware Design",
        copy: "Every form, widget, and integration is evaluated for HIPAA implications. We use compliant form vendors, provide BAA documentation, and build with patient data protection as a first principle.",
      },
    ],
  },
  process: {
    title: "How We Build Healthcare Websites",
    copy: "A structured process designed around the unique compliance, content, and conversion needs of medical practices.",
    steps: [
      {
        title: "Discovery",
        copy: "We learn your specialties, patient demographics, EHR systems, and compliance requirements before writing a single line of code.",
      },
      {
        title: "Design",
        copy: "Clean, trustworthy visual design that reflects your practice's professionalism — reviewed with you before development begins.",
      },
      {
        title: "Develop",
        copy: "Full build with booking integrations, HIPAA-aware forms, patient portal links, and local SEO structure baked into every page.",
      },
      {
        title: "Launch",
        copy: "Go-live coordination, Search Console setup, and a 30-day support window. Your team gets a training session and full content documentation.",
      },
    ],
  },
  results: {
    title: "What Medical Practices Gain After Launch",
    copy: "The reference site reports outcomes for practices that upgraded their online experience.",
    items: [
      {
        value: "80%",
        title: "Research before visiting",
        copy: "Patients look up providers and reviews online before visiting.",
      },
      {
        value: "3.3×",
        title: "More patient bookings",
        copy: "Average increase in online appointment requests after launch.",
      },
      {
        value: "HIPAA-aware",
        title: "Privacy-minded builds",
        copy: "Forms and vendors are considered during planning and implementation.",
      },
    ],
  },
  faq: {
    title: "Questions About HealthCare Web Design",
    items: [
      [
        "How do you ensure HIPAA compliance on the website?",
        "We use HIPAA-compliant form and communication vendors (such as Hushmail or JotForm HIPAA), avoid storing PHI on the website server itself, and provide Business Associate Agreements (BAAs) where applicable. We also advise on appointment scheduler integrations that maintain HIPAA standards.",
      ],
      [
        "Can you integrate with our existing EHR or scheduling system?",
        "In most cases, yes. We integrate with scheduling widgets from systems like Zocdoc, athenahealth, eClinicalWorks, and others that offer embeddable booking tools. If your EHR has a patient-facing scheduling module, we can embed or link to it seamlessly from your website.",
      ],
      [
        "Do you build websites for multi-location practices?",
        "Yes. We have a multi-location page structure that gives each location its own SEO-optimized page — with unique hours, map, phone number, and staff — while maintaining consistent branding and navigation across the entire site.",
      ],
      [
        "How quickly will we start seeing new patient inquiries?",
        "For most practices in competitive markets, ranking improvements begin to appear within 4 to 8 weeks of launch as Google indexes the new site structure. Booking and inquiry volume typically increases measurably within the first 60 to 90 days, especially for practices in markets with limited competition for local search terms.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page medical practice site",
        "Services overview",
        "Physician bio",
        "Appointment request form",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Provider profiles",
        "Patient resources section",
        "Appointment booking",
        "Advanced local SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full practice website",
        "Telehealth integration",
        "Patient portal",
        "Insurance info pages",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom healthcare platform",
        "EHR integration",
        "Multi-provider management",
        "Full patient self-service portal",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Healthcare Website Packages",
    copy: "One-time builds and ongoing monthly plans for medical practices, clinics, and healthcare providers ready to grow their patient base online.",
  },
};
