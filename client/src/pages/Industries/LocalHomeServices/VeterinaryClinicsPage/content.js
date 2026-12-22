import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const veterinaryContent = {
  name: "Veterinary Web Design",
  shortName: "veterinary",
  cta: {
    eyebrow: "Ready to Fill Your Schedule?",
    title: "Let's Build a Website That Grows Your Veterinary Practice",
    copy: "Book a free 30-minute strategy call — no obligation, no hard sell.",
    buttonLabel: "Plan Your Clinic Website",
  },
  hero: {
    eyebrow: "Veterinary Web Design",
    before: "Web Design For Veterinary Clinics & ",
    accent: "Animal Hospitals",
    after: "",
    copy: "Help pet owners find you, book appointments online, and trust your practice before they ever walk in the door. We build websites that keep your schedule full.",
  },
  metrics: [
    { value: "88%", label: "of pet owners search online for a vet" },
    { value: "2.7×", label: "avg increase in new patient signups" },
    { value: "4.9★", label: "avg Google rating after launch" },
    { value: "14 days", label: "average delivery time" },
  ],
  problems: {
    eyebrow: "Pain Points We Solve",
    title: "Why Pet Owners Choose the Competitor Instead of You",
    copy: "Your skills as a vet speak for themselves — but if your website doesn't, you're losing patients every day.",
    items: [
      {
        title: "No Online Appointment Booking",
        copy: "Pet owners expect to book online at any hour. Without it, they may choose a clinic that makes scheduling easier.",
      },
      {
        title: "Emergency Info Is Buried",
        copy: "When a pet is sick at midnight, panicked owners need your emergency number and after-hours info instantly. If they can't find it, they Google someone else.",
      },
      {
        title: "No Way to Showcase Care Quality",
        copy: "Pet owners choose vets they trust. Without doctor bios, staff photos, and patient stories, your website doesn't build the emotional connection that drives decisions.",
      },
    ],
  },
  offerings: {
    title: "Everything Your Veterinary Website Needs to Convert",
    copy: "Make care information accessible and give pet owners a simple way to take action.",
    items: [
      {
        title: "Online Appointment Booking",
        copy: "Integrate with your practice management software so pet owners can book, reschedule, and receive reminders without a phone call.",
      },
      {
        title: "Emergency Hours Banner",
        copy: "A prominent, always-visible emergency contact strip so owners in crisis can reach you in seconds, day or night.",
      },
      {
        title: "Doctor & Staff Profiles",
        copy: "Introduce your veterinarians and techs with photos, credentials, and personal pet stories that build instant trust with new clients.",
      },
      {
        title: "New Patient Online Forms",
        copy: "Let new clients complete intake forms before their first visit, saving your team time and giving owners a smooth, modern experience.",
      },
      {
        title: "Services by Pet Type",
        copy: "Dedicated pages for dogs, cats, exotic animals, and more — so every visitor immediately feels your practice speaks to their specific pet.",
      },
      {
        title: "Google Reviews Display",
        copy: "Automatically showcase your 5-star reviews to build credibility and convert website visitors into booked appointments.",
      },
    ],
  },
  process: {
    title: "From Discovery to a Full Patient Schedule",
    copy: "A clear four-step process designed around your practice and the pet owners you serve.",
    steps: [
      {
        title: "Discovery",
        copy: "We learn about your practice, services, team, and the pet owners you serve best.",
      },
      {
        title: "Design",
        copy: "We craft a warm, professional design that reflects your clinic's care and personality.",
      },
      {
        title: "Develop",
        copy: "We build your site with booking integrations, mobile optimization, and local SEO.",
      },
      {
        title: "Launch",
        copy: "We launch, train your team, and monitor for 30 days to make sure everything runs perfectly.",
      },
    ],
  },
  results: {
    eyebrow: "Why It Works",
    title: "Built for the Way Pet Owners Actually Search",
    copy: "Over 88% of pet owners use Google to find and evaluate veterinary clinics before calling. We build sites that rank in your city, answer every question before it's asked, and make booking as easy as ordering takeout.",
    items: [
      {
        value: "Local",
        title: "SEO Optimized",
        copy: 'Your clinic shows up when someone in your city searches "vet near me" or "animal hospital [city]."',
      },
      {
        value: "Mobile-First Design",
        title: "Responsive across all devices",
        copy: "Most pet owners search on their phone. Your site looks and works perfectly on every device.",
      },
      {
        value: "Trust",
        title: "Building Design",
        copy: "Staff photos, certifications, and patient testimonials turn first-time visitors into loyal clients.",
      },
    ],
  },
  faq: {
    title: "Veterinary Web Design Questions",
    items: [
      [
        "Can you integrate with my practice management software?",
        "Yes — we work with Avimark, Cornerstone, ezyVet, ImproMed, and most major systems. We'll connect your online booking directly to your scheduling software so appointments sync automatically.",
      ],
      [
        "How long does it take to build a vet website?",
        "Most veterinary websites are designed, built, and launched within 14–21 days. We keep the process fast without cutting corners on quality.",
      ],
      [
        "Will my website show up on Google for local searches?",
        'Every site we build includes on-page local SEO — keyword-optimized pages, schema markup, Google Business Profile alignment, and fast load speeds that help you rank for searches like "vet in [your city]."',
      ],
      [
        "Do you include a pharmacy or prescription refill page?",
        "Absolutely. We can create a pharmacy/refill request page and link to your online pharmacy partner, giving clients a convenient, branded experience for medications and preventatives.",
      ],
    ],
  },
  pricing: createPricing([
    [
      "5-page veterinary site",
      "Services list",
      "Appointment request form",
      "Pet care tips section",
      "Local SEO setup",
      "14-day delivery",
      "30 days support",
    ],
    [
      "Up to 15 pages",
      "Online pet registration",
      "Appointment booking",
      "Vet team profiles",
      "Advanced local SEO",
      "30-day delivery",
      "60 days support",
    ],
    [
      "Full veterinary hospital site",
      "Patient/pet portal",
      "Multi-doctor management",
      "Emergency info & hours",
      "Google/Meta ad setup",
      "45-day delivery",
      "90 days support",
    ],
    [
      "Custom veterinary platform",
      "Practice management integration",
      "Multi-location management",
      "Client self-service portal",
      "Dedicated project manager",
      "60-day delivery",
      "12 months support",
    ],
  ]),
};
