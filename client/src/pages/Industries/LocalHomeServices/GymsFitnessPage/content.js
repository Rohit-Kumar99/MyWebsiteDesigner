import { createPricing, sharedProcessSteps } from "../../components/IndustryDetailPage.jsx";

export const gymsContent = {
  name: "Gym & Fitness Web Design", shortName: "fitness",
  cta: {
    eyebrow: "Ready to grow your membership?",
    title: "Turn local interest into stronger sign-ups.",
    copy: "Make classes, membership options, and trial offers easy to discover so prospective members know how to get started.",
    buttonLabel: "Grow your fitness business",
  },
  hero: { eyebrow: "Gym & Fitness Web Design", before: "Web Design for ", accent: "Gyms & Fitness", after: " Studios", copy: "Turn your facility, classes, and community into a reason to join. We build mobile-first fitness websites that make it easy to explore memberships and take the first step." },
  metrics: [{ value: "3.1×", label: "more membership signups for FitLife Gym" }, { value: "620", label: "members reached in one client story" }, { value: "Mobile-first", label: "class and membership browsing" }],
  problems: { title: "Why Gym Websites Don't Convert Visitors Into Members", copy: "Prospective members compare facilities, classes, and prices before committing. Give them a clear way to try your gym.", items: [
    { title: "Membership Options Are Hard to Compare", copy: "Unclear pricing and benefits make it difficult for prospective members to decide which plan is right for them." }, { title: "Class Schedules Are Out of Date", copy: "Visitors need an accurate schedule and a simple way to learn about classes, instructors, and availability." }, { title: "No Low-Commitment First Step", copy: "Without a free trial, tour request, or introductory offer, visitors may postpone joining or choose a competitor." },
  ] },
  offerings: { title: "A Fitness Website That Gets Members Through the Door", copy: "Bring your facility, team, timetable, and membership offer together in one clear experience.", items: [
    { title: "Membership Plans & Pricing", copy: "Explain plan options and benefits so visitors can find the membership that fits." }, { title: "Class Schedule & Booking", copy: "Publish class details and connect booking tools so members know what is happening." }, { title: "Free Trial & Tour Requests", copy: "Make the first visit easy with a trial signup or guided-tour request." }, { title: "Trainer & Instructor Profiles", copy: "Showcase the coaches, credentials, and specialties behind your community." }, { title: "Facility & Member Gallery", copy: "Give prospective members a feel for the space, equipment, classes, and culture." }, { title: "Membership Signup Integration", copy: "Connect your existing member platform and streamline the path from interest to signup." },
  ] },
  process: { title: "From Your Gym's Energy to More Memberships", copy: "Four straightforward steps shaped around your membership model and community.", steps: sharedProcessSteps },
  results: { title: "Digital Experiences That Move Memberships Forward", copy: "FitLife Gym's story shows the value of a clear membership journey and a site built for mobile discovery.", items: [{ value: "3.1×", title: "membership signups", copy: "Compared with the prior quarter for FitLife Gym." }, { value: "200 → 620", title: "members in one year", copy: "Growth reported by FitLife Gym's general manager." }, { value: "$0", title: "ad spend in the case study", copy: "The website helped drive the reported growth." }] },
  testimonial: { quote: "We grew from 200 to 620 members in one year. The website was the single biggest driver.", name: "Jordan H.", title: "General Manager, FitLife Gym" },
  faq: { title: "Questions About Gym & Fitness Web Design", items: [
    ["Can you connect the site to our membership software?", "Yes. We can link or embed your existing signup, booking, and member login tools, subject to the platform's integration options."], ["Can we publish class schedules and membership prices?", "Yes. We can present schedules, plan details, and pricing clearly and make updates manageable for your team."], ["Can the site offer free trials or tours?", "Yes. Trial signups and tour requests can be added throughout the pages and routed to your staff."], ["Will members be able to book classes on their phones?", "We design the experience for mobile and can connect the booking system your gym already uses."],
  ] },
  pricing: createPricing([["5-page gym website", "Membership overview", "Class schedule section", "Free trial inquiry form", "Local SEO setup", "14-day delivery", "30 days support"], ["Up to 15 pages", "Membership plans & pricing", "Class booking integration", "Trainer profiles", "Advanced local SEO", "30-day delivery", "60 days support"], ["Full fitness website", "Online membership signup", "Member portal links", "Multiple class programs", "Google/Meta ad setup", "45-day delivery", "90 days support"], ["Custom fitness platform", "Multi-location management", "Membership system integration", "Automated lead workflows", "Dedicated project manager", "60-day delivery", "12 months support"]]),
};
