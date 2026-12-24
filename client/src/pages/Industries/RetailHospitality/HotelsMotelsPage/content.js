import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const hotelsContent = {
  name: "Hotel & Hospitality Web Design",
  shortName: "hospitality",
  cta: {
    eyebrow: "Ready to own your bookings?",
    title:
      "Stop sharing your revenue with OTAs — let's build your direct booking machine",
    copy: "Book a free 30-minute call. We'll analyze your current booking mix and show you exactly how much you could save with a direct-booking website.",
    buttonLabel: "Book a Discovery Call — It's Free",
  },
  hero: {
    eyebrow: "Hotel & Accommodation Web Design",
    before: "Web Design for Hotels, Motels & ",
    accent: "Boutique Accommodations",
    after: "",
    copy: "We help US hospitality properties escape OTA dependency with stunning websites that drive direct bookings, showcase your property's unique character, and build loyal repeat guests.",
    primary: "Get a Free Hotel Site Audit",
    secondary: "See Our Work",
  },
  metrics: [
    { value: "28%", label: "Average OTA commission saved via direct bookings" },
    { value: "120+", label: "US hotel and hospitality sites launched" },
    { value: "55%", label: "Average increase in direct booking revenue" },
    {
      value: "30days",
      label: "Post-launch support included with every project",
    },
  ],
  problems: {
    eyebrow: "Why Hotels Come to Us",
    title: "Stop losing 20–30% of every booking to Booking.com and Expedia",
    copy: "OTAs are a necessary evil — but they shouldn't be your primary booking channel. A high-converting hotel website changes that equation dramatically.",
    items: [
      {
        title: "OTAs take 20–30% commission on every booking",
        copy: "Booking.com, Expedia, and Hotels.com are eating your margin on every single reservation. A property with a great direct-booking website can shift 30–50% of reservations off OTAs and straight to your bottom line.",
      },
      {
        title: "Generic site loses direct bookings",
        copy: "A template that looks like every other hotel site doesn't give travelers a reason to book direct. When your website looks better and offers more value than the OTA listing, guests choose you — directly.",
      },
      {
        title: "No way to showcase your property's uniqueness",
        copy: "OTA listings flatten your property into a grid of photos and stars. Your own website can tell the full story — your rooms, your amenities, your location, your vibe — in a way that drives emotional decisions to book.",
      },
    ],
  },
  offerings: {
    title: "A complete online presence for your property",
    copy: 'From your booking engine to your local attractions guide, we build every page that moves a traveler from "interesting" to "booked."',
    items: [
      {
        title: "Direct Booking Engine",
        copy: "Commission-free booking integrations (SynXis, Cloudbeds, Little Hotelier, or custom) that let guests book directly on your site with rate parity and exclusive direct-only perks.",
      },
      {
        title: "Room & Suite Pages",
        copy: "Individual room type pages with full-screen photography, amenity checklists, bed configurations, view descriptions, and direct booking CTAs that convert explorers into guests.",
      },
      {
        title: "Photo Gallery & Virtual Tours",
        copy: "Immersive galleries that showcase every corner of your property — lobby, rooms, pool, restaurant, spa, views — organized to tell a visual story that sells the stay before they arrive.",
      },
      {
        title: "Local Attractions Guide",
        copy: "A curated destination guide that positions your property as the local expert — featuring nearby attractions, dining, events, and things to do that give guests another reason to choose and return.",
      },
      {
        title: "Packages & Special Offers",
        copy: "Dedicated package pages (romance packages, family getaways, golf & stay deals) that increase average booking value and give direct bookers exclusive perks unavailable on OTAs.",
      },
      {
        title: "Groups, Events & Reviews",
        copy: "Group and event inquiry pages for weddings, corporate retreats, and conferences. Integrated review widgets to display your TripAdvisor and Google ratings and build instant trust.",
      },
    ],
  },
  process: {
    title: "Four steps to a website that fills rooms directly",
    copy: "A proven process refined across 120+ hospitality projects — from boutique B&Bs to multi-property motel groups.",
    steps: [
      {
        title: "Discovery",
        copy: "We analyze your current booking mix, OTA dependency ratio, guest demographics, and seasonal patterns. We identify which pages and features will drive the fastest shift to direct bookings.",
      },
      {
        title: "Design",
        copy: "Our designers craft a visual experience that matches your property's character — luxury boutique, coastal resort, or family-friendly inn — with a booking flow designed to minimize drop-offs.",
      },
      {
        title: "Develop",
        copy: "We build all pages, integrate your booking engine, set up rate display and availability calendars, connect your PMS, and implement local SEO to rank for destination searches in your market.",
      },
      {
        title: "Launch",
        copy: "We launch, test every booking flow end-to-end, train your front desk team, and monitor performance for 30 days — tracking direct booking rates and adjusting CTAs to maximize conversion.",
      },
    ],
  },
  results: {
    eyebrow: "Client Results — Hospitality",
    title: "More Direct Bookings. Less Commission Leakage.",
    copy: "The reference page reports results across hospitality projects.",
    items: [
      {
        value: "+48%",
        title: "Direct bookings in 6 months",
        copy: "Boutique inn, Vermont.",
      },
      {
        value: "$220K",
        title: "Saved in OTA commissions",
        copy: "Mountain resort, Colorado — annual.",
      },
      {
        value: "3.8×",
        title: "ROI on website investment",
        copy: "Motel group, Florida — first year.",
      },
    ],
  },
  faq: {
    title: "Hotel web design questions answered",
    items: [
      [
        "Which booking engine do you recommend for independent hotels?",
        "For independent hotels, we most commonly recommend Cloudbeds, Little Hotelier, or SynXis depending on your property size and budget. All offer direct integration with a commission-free booking button on your site. We'll walk you through the right fit for your operation during discovery.",
      ],
      [
        "Can you help us reduce our dependency on Booking.com and Expedia?",
        `That's exactly what we're designed to do. A well-designed direct booking site combined with a "Book Direct = Best Rate" guarantee and exclusive perks can realistically shift 25–45% of your reservations off OTAs within 12 months — saving thousands per month in commissions.`,
      ],
      [
        "How long does a hotel website project take?",
        "Most hotel websites take 8–12 weeks from kickoff to launch. Boutique properties with fewer room types can be completed faster (6 weeks). Larger resort-style properties with multiple facilities, restaurants, and spa pages may take 12–16 weeks. We provide a clear timeline during your proposal.",
      ],
      [
        "Will you optimize the site for local and destination search terms?",
        `Yes — local SEO is built into every hotel website we create. We target destination keywords ("hotels in [city]", "boutique inn near [attraction]"), implement structured data markup, optimize your Google Business Profile, and create location-specific content pages that rank for what travelers in your market are searching.`,
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page hotel site",
        "Rooms overview",
        "Amenities page",
        "Booking link",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Room gallery & details",
        "Booking widget integration",
        "Packages & deals pages",
        "Advanced local SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full hotel site",
        "Direct booking engine",
        "Event/meeting booking",
        "Loyalty program",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom hospitality platform",
        "PMS integration",
        "Multi-property management",
        "Revenue management tools",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Hotel & Hospitality Website Packages",
    copy: "One-time builds and ongoing monthly plans to help hotels, inns, and B&Bs drive more direct bookings and reduce OTA dependence.",
  },
};
