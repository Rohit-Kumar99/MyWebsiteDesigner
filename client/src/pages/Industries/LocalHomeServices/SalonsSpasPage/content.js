import { createPricing, sharedProcessSteps } from "../../components/IndustryDetailPage.jsx";

export const salonsContent = {
  name: "Salon & Spa Web Design", shortName: "salon and spa",
  cta: {
    eyebrow: "Ready to fill more appointment slots?",
    title: "Turn service browsing into easy bookings.",
    copy: "Present your services, pricing, and team beautifully, then guide clients to book the treatment that is right for them.",
    buttonLabel: "Plan your salon website",
  },
  hero: { eyebrow: "Salon & Spa Web Design", before: "Web Design for ", accent: "Salons & Spas", after: "", copy: "Show the experience, services, and people behind your salon. We build elegant, mobile-friendly websites that make it easy for clients to explore your work and book an appointment." },
  metrics: [{ value: "24/7", label: "online appointment availability" }, { value: "Mobile-first", label: "service discovery and booking" }, { value: "One tap", label: "from browsing to booking" }],
  problems: { title: "Why Salon Websites Leave Chairs Empty", copy: "Clients want to see your services, prices, and work before they book. Make that decision simple.", items: [
    { title: "Booking Takes Too Many Steps", copy: "If a client has to call during business hours or message on social media, they may choose a salon with a simpler booking path." }, { title: "Services & Pricing Are Unclear", copy: "Hard-to-find service menus and prices leave new clients unsure what to book or how long it takes." }, { title: "Your Work Isn't on Display", copy: "A salon's results build trust. Without strong galleries, staff profiles, and reviews, the site misses its best proof." },
  ] },
  offerings: { title: "A Digital Experience That Fills the Calendar", copy: "Let clients understand your services, meet your team, and book with confidence.", items: [
    { title: "Online Appointment Booking", copy: "Connect your booking platform so clients can find and reserve a time at their convenience." }, { title: "Services & Price Menu", copy: "Organize treatments, durations, and starting prices into a clear, easy-to-browse menu." }, { title: "Before & After Gallery", copy: "Show the transformations and signature work that help clients choose your salon." }, { title: "Stylist & Specialist Profiles", copy: "Introduce your team, specialties, and booking options to help clients find the right person." }, { title: "Gift Cards & Promotions", copy: "Promote seasonal offers, packages, and gift cards to support repeat visits and referrals." }, { title: "Reviews & Social Gallery", copy: "Bring client feedback and recent work into the experience while keeping the next step clear." },
  ] },
  process: { title: "From Your Brand to the First Online Booking", copy: "A collaborative four-step process designed to fit around your salon schedule.", steps: sharedProcessSteps },
  results: { title: "More Than a Beautiful Website", copy: "A clear online experience helps prospective clients decide, book, and return.", items: [{ value: "Clear", title: "service discovery", copy: "Visitors can compare services, prices, and specialists." }, { value: "Easy", title: "appointment requests", copy: "Booking tools help turn interest into a scheduled visit." }, { value: "Stronger", title: "first impressions", copy: "Your brand and best work come through before a client walks in." }] },
  faq: { title: "Questions About Salon & Spa Web Design", items: [
    ["Can clients book directly through the website?", "Yes. We can connect booking tools your salon already uses or set up a clear route to your online appointment calendar."], ["Can we show prices and treatment details?", "Yes. We organize services, descriptions, durations, and pricing so clients can choose the right appointment."], ["Can our team update photos and offers?", "Yes. The site can include an easy-to-manage gallery and content areas for promotions, services, and team profiles."], ["Will the site help local clients find us?", "We build local SEO foundations, mobile-friendly pages, location details, and clear links to your Google Business Profile."],
  ] },
  pricing: createPricing([["5-page salon/spa site", "Services & price list", "Booking link or form", "Contact & location details", "Local SEO setup", "14-day delivery", "30 days support"], ["Up to 15 pages", "Online booking integration", "Team profiles", "Work photo gallery", "Advanced local SEO", "30-day delivery", "60 days support"], ["Full salon website", "Multiple booking flows", "Gift card & promotion pages", "Multi-specialist structure", "Google/Meta ad setup", "45-day delivery", "90 days support"], ["Custom salon platform", "Multi-location management", "Booking system integrations", "Client retention workflows", "Dedicated project manager", "60-day delivery", "12 months support"]]),
};
