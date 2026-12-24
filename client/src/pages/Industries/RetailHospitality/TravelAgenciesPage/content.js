import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const travelContent = {
  name: "Travel Agency Web Design",
  shortName: "travel",
  cta: {
    eyebrow: "Ready to book more trips online?",
    title: "Let's build the travel website that works for you around the clock",
    copy: "Book a free 30-minute discovery call. We'll review your current site and map out the exact pages that will drive the most booking inquiries.",
    buttonLabel: "Book a Discovery Call — It's Free",
  },
  hero: {
    eyebrow: "Travel Agency & Tour Operator Web Design",
    before: "Web Design for Travel Agencies & ",
    accent: "Tour Operators",
    after: "",
    copy: "We build travel websites that inspire wanderlust and capture bookings — giving US travel agencies and tour operators the digital presence to compete in a crowded market without losing business to Expedia.",
    primary: "Get a Free Travel Site Review",
    secondary: "Explore Our Work",
  },
  metrics: [
    {
      value: "85%",
      label: "of travelers research trips online before booking with an agent",
    },
    {
      value: "90+",
      label: "US travel agency and tour operator sites launched",
    },
    {
      value: "3×",
      label: "Average increase in online inquiry volume post-launch",
    },
    { value: "4.8/5", label: "Average client satisfaction rating" },
  ],
  problems: {
    eyebrow: "The Real Challenge",
    title: "Great trips deserve a website that sells them",
    copy: "You've built curated experiences that Expedia can't replicate — but if your website doesn't communicate that, you're invisible to the clients who would love what you offer.",
    items: [
      {
        title: "Can't compete against Expedia without a great site",
        copy: "Expedia wins on price. You win on expertise, customization, and experience. But only if your website communicates that value clearly enough to justify the premium — and most travel agency sites fail to do this.",
      },
      {
        title: "No itinerary or package showcase",
        copy: "Travelers want to envision their trip before they commit. Without detailed tour pages, day-by-day itineraries, and destination photography, prospects leave your site to look elsewhere and don't come back.",
      },
      {
        title: "Hard to build an email list for repeat bookings",
        copy: "Repeat travelers are your most profitable segment. Without strategic email capture through newsletter signups, lead magnets, and trip inspiration downloads, you're leaving your best long-term revenue channel completely untapped.",
      },
    ],
  },
  offerings: {
    title: "Everything a travel agency needs to book more trips online",
    copy: "From your tour pages to your travel blog, we build a complete digital presence that moves prospects from dreaming to booking.",
    items: [
      {
        title: "Tour & Package Pages",
        copy: "Rich tour detail pages with day-by-day itineraries, inclusions & exclusions, pricing tiers, departure dates, and stunning destination imagery that makes the trip impossible to resist.",
      },
      {
        title: "Booking Request Forms",
        copy: "Smart inquiry forms that capture traveler preferences, group size, travel dates, and budget — giving your agents all the information they need to respond with a tailored proposal fast.",
      },
      {
        title: "Destination Guides",
        copy: "SEO-rich destination content that ranks for travel searches and positions your agency as the local expert — covering climate, culture, best times to visit, and insider tips your competitors don't share.",
      },
      {
        title: "Photo & Video Gallery",
        copy: "Immersive media galleries showcasing real client trips, destination highlights, and behind-the-scenes moments that build trust and inspire new travelers to reach out.",
      },
      {
        title: "Customer Reviews & Testimonials",
        copy: "Structured review pages and testimonial systems that capture post-trip feedback and display it prominently — the social proof that converts hesitant prospects into confident bookers.",
      },
      {
        title: "Newsletter, Blog & FAQ",
        copy: "Email capture integrated with your CRM, a travel tips blog that drives organic search traffic, and a comprehensive FAQ page that handles objections and moves prospects closer to booking.",
      },
    ],
  },
  process: {
    title: "How we build your travel agency's digital growth engine",
    copy: "Four focused steps — from understanding your specialty to launching a site that books trips while you sleep.",
    steps: [
      {
        title: "Discovery",
        copy: "We map your specialties, target traveler profiles, most popular tours, and competitive landscape. We identify your top SEO opportunities and the content gaps costing you bookings.",
      },
      {
        title: "Design",
        copy: "We create a visual identity that inspires adventure — rich imagery, compelling typography, and an information architecture that leads visitors naturally toward inquiry and booking pages.",
      },
      {
        title: "Develop",
        copy: "We build every tour page, destination guide, and blog framework. We integrate your CRM, email marketing platform, and booking request system with automated response flows.",
      },
      {
        title: "Launch",
        copy: "We go live with full SEO configuration, Google Analytics setup, and conversion tracking. We monitor leads in the first 30 days and optimize CTAs and forms based on real user behavior.",
      },
    ],
  },
  results: {
    eyebrow: "Client Results — Travel",
    title: "From Inspiration to Qualified Travel Inquiries",
    copy: "The reference page highlights results across travel agency and tour operator websites.",
    items: [
      {
        value: "+190%",
        title: "Inquiry form submissions",
        copy: "Luxury tour operator, California.",
      },
      {
        value: "12K",
        title: "Email subscribers in year one",
        copy: "Adventure travel agency, Colorado.",
      },
      {
        value: "4.2×",
        title: "Return on website investment",
        copy: "Family travel specialist, Texas.",
      },
    ],
  },
  faq: {
    title: "Travel agency web design questions answered",
    items: [
      [
        "Can you add online booking directly to our travel agency site?",
        'Yes. We can integrate direct booking engines for your products (TourCMS, FareHarbor, Rezdy) or implement custom inquiry-to-booking workflows that match how your agency operates. Many travel agencies prefer a "request a quote" flow rather than instant booking, and we design for both approaches depending on your service model.',
      ],
      [
        "How do we compete with Expedia and Google Flights on search?",
        `You don't fight Expedia on their terms — you win on niche expertise. We build destination guides, itinerary content, and long-tail SEO pages that rank for specific trip types ("10-day Italy tour for families," "best Costa Rica eco-lodges") where OTAs have no specialized content and can't compete with a curated expert voice.`,
      ],
      [
        "How long does a travel agency website take to build?",
        "Most travel agency sites take 8–12 weeks, depending on the number of tours and destinations covered. We prioritize your top 5–10 revenue-generating packages first to get you live faster, then build out additional content in a second phase if needed.",
      ],
      [
        "Will you help us grow our email newsletter subscriber list?",
        "Absolutely. We build strategic email capture points throughout your site — exit-intent popups, destination guide downloads, trip planning checklists, and early-access offers. We integrate with Mailchimp, Klaviyo, ActiveCampaign, or your preferred platform, with automation sequences designed for the travel customer journey.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page travel agency site",
        "Destinations/packages",
        "Contact form",
        "Local SEO setup",
        "Mobile responsive",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Tour catalog",
        "Booking request forms",
        "Traveler reviews",
        "Advanced SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full travel site",
        "Online booking engine",
        "Itinerary builder",
        "Loyalty program",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom travel platform",
        "GDS integration",
        "Multi-destination management",
        "Automated booking workflows",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Travel Agency Website Packages",
    copy: "One-time builds and ongoing monthly plans for travel agencies and tour operators ready to attract more bookings online.",
  },
};
