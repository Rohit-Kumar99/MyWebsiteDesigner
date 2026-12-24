import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const restaurantsContent = {
  name: "Restaurant Web Design",
  shortName: "restaurant",
  cta: {
    eyebrow: "Ready to fill more tables?",
    title: "Let's build the restaurant website that works as hard as you do",
    copy: "Book a free 30-minute discovery call. We'll review your current online presence and map out exactly what your restaurant needs to grow.",
    buttonLabel: "Book a Discovery Call — It's Free",
  },
  hero: {
    eyebrow: "Restaurant & Food Business Web Design",
    before: "Web Design for Restaurants, Cafes & ",
    accent: "Food Businesses",
    after: "",
    copy: "We design restaurant websites that put your best dishes forward, drive real reservations, and give customers every reason to choose you — instead of the Yelp listing next door.",
    primary: "Get a Free Restaurant Site Review",
    secondary: "Explore Our Work",
  },
  metrics: [
    {
      value: "40%",
      label: "Average increase in online reservations post-launch",
    },
    { value: "150+", label: "US restaurant & food business websites launched" },
    {
      value: "72hrs",
      label: "Average time from call to full project proposal",
    },
    {
      value: "4.9/5",
      label: "Average client rating across all restaurant projects",
    },
  ],
  problems: {
    eyebrow: "The Real Problem",
    title:
      "Your food is incredible — your website shouldn't be the thing holding you back",
    copy: "Most restaurant websites are outdated, slow, and impossible to navigate on a phone. Here's what we hear from owners right before they hire us.",
    items: [
      {
        title: "Outdated menus customers can't find",
        copy: "A PDF menu that doesn't load on mobile, or a menu that hasn't been updated since 2021, costs you orders every single night. Customers want to browse before they book — or they move on.",
      },
      {
        title: "No online ordering or reservation system",
        copy: "Customers expect to book a table or order takeout online. If your site forces them to call, you're losing the under-40 crowd to restaurants that made it easy. We integrate the tools that make this seamless.",
      },
      {
        title: "Yelp owns your first impression",
        copy: "When Google searches for your restaurant lead to a Yelp page you don't control, you're letting a third party set expectations. Your own website — ranking above Yelp — puts you back in control.",
      },
    ],
  },
  offerings: {
    title: "Every page your guests need — before they visit",
    copy: "From your menu to your events calendar, we build a complete digital presence that fills tables, drives takeout orders, and tells your restaurant's story the right way.",
    items: [
      {
        title: "Online Menu Pages",
        copy: "Beautiful, mobile-friendly menu pages with photography, dietary labels, pricing, and section navigation. Customers can browse everything before they book or order.",
      },
      {
        title: "Reservation & Booking Widget",
        copy: "Integrated reservation systems (OpenTable, Resy, or custom) that let guests book directly from your site — cutting phone traffic and reducing no-shows with automated reminders.",
      },
      {
        title: "Online Ordering Integration",
        copy: "First-party online ordering that keeps more money in your pocket than third-party apps. We integrate with Toast, Square, or your preferred POS for seamless kitchen workflows.",
      },
      {
        title: "Catering & Private Events Pages",
        copy: "Dedicated catering pages with menu options, capacity info, inquiry forms, and pricing guides — designed to capture corporate and private event leads at scale.",
      },
      {
        title: "Chef & Our Story Pages",
        copy: "Brand storytelling pages that humanize your restaurant — introducing your chef, your sourcing philosophy, and the history behind your concept to build emotional connection with guests.",
      },
      {
        title: "Events, Gallery & Gift Cards",
        copy: "Event calendars to promote live music, tastings, and specials. A stunning photo gallery to showcase ambiance and dishes. Gift card purchase pages to drive additional revenue year-round.",
      },
    ],
  },
  process: {
    title: "How we build your restaurant's online home",
    copy: "We keep things simple and transparent — four steps from our first call to your grand digital opening.",
    steps: [
      {
        title: "Discovery",
        copy: "We learn your cuisine, brand voice, target diners, and revenue goals. We review your current online presence, competitor sites, and identify the pages that will drive the most impact.",
      },
      {
        title: "Design",
        copy: "Our designers create a visual concept that reflects your restaurant's personality — from color palette and typography to the photography layout and overall mood of the site.",
      },
      {
        title: "Develop",
        copy: "We build every page, integrate your ordering and reservation systems, set up your menu CMS so you can update it yourself, and optimize the entire site for local SEO and speed.",
      },
      {
        title: "Launch",
        copy: "We go live, set up Google Business Profile integrations, train your team on updating menus and events, and monitor the site for 30 days post-launch to ensure everything runs smoothly.",
      },
    ],
  },
  results: {
    eyebrow: "Client Results — Restaurants",
    title: "A Website That Helps Fill Tables and Drive Orders",
    copy: "The reference page highlights outcomes across restaurant clients.",
    items: [
      {
        value: "+62%",
        title: "Online orders in 90 days",
        copy: "Family Italian restaurant, New Jersey.",
      },
      {
        value: "#1",
        title: "Google ranking for local search",
        copy: "“Best brunch [city]” — cafe owner, Arizona.",
      },
      {
        value: "280%",
        title: "More catering inquiries",
        copy: "BBQ restaurant chain, Georgia.",
      },
    ],
  },
  faq: {
    title: "Restaurant web design — your questions answered",
    items: [
      [
        "Can we update our menu ourselves after the site launches?",
        "Yes — every restaurant site we build includes a simple CMS (Content Management System) that lets your staff update menu items, prices, specials, and photos without touching any code. We provide a training walkthrough before handoff and written documentation for your team.",
      ],
      [
        "Do you integrate with OpenTable, Toast, or other restaurant systems?",
        "Yes. We integrate with all major reservation platforms (OpenTable, Resy, Yelp Reservations) and online ordering/POS systems (Toast, Square, Clover, ChowNow). If you use a different system, let us know during discovery — we've integrated with dozens of platforms and can typically connect anything with an API or embed code.",
      ],
      [
        "Will my restaurant site rank higher than my Yelp page on Google?",
        "With a properly optimized website and consistent Google Business Profile, most of our restaurant clients outrank their Yelp listings for branded searches within 60–90 days of launch. We build every site with local SEO best practices baked in — schema markup, fast load times, and geo-targeted content.",
      ],
      [
        "How much does a restaurant website cost?",
        "Restaurant websites typically start at $3,500 for a foundational site with menu, reservations, and contact pages, and range up to $12,000+ for full-featured sites with online ordering, event management, and catering portals. We provide a fixed-price proposal after your discovery call — no surprises.",
      ],
    ],
  },
  pricing: {
    ...createPricing([
      [
        "5-page restaurant site",
        "Menu page",
        "Hours & location/map",
        "Contact form",
        "Local SEO setup",
        "14-day delivery",
        "30 days support",
      ],
      [
        "Up to 15 pages",
        "Full online menu",
        "Reservations form",
        "Photo gallery + event calendar",
        "Advanced local SEO",
        "30-day delivery",
        "60 days support",
      ],
      [
        "Full restaurant site",
        "Online ordering system",
        "Loyalty program setup",
        "Catering booking page",
        "Google/Meta ad setup",
        "45-day delivery",
        "90 days support",
      ],
      [
        "Custom restaurant platform",
        "POS integration",
        "Delivery app integration",
        "Multi-location management",
        "Dedicated project manager",
        "60-day delivery",
        "12 months support",
      ],
    ]),
    title: "Restaurant Website Packages",
    copy: "One-time builds and ongoing monthly plans for restaurants, cafes, and food service businesses ready to attract more diners online.",
  },
};
