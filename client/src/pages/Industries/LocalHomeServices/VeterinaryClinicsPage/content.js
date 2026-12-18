import { createPricing, sharedProcessSteps } from "../../components/IndustryDetailPage.jsx";

export const veterinaryContent = {
  name: "Veterinary Web Design", shortName: "veterinary",
  cta: {
    eyebrow: "Ready to help more pets get the care they need?",
    title: "Make it easier for pet owners to choose your clinic.",
    copy: "Introduce your providers, services, and appointment options in a reassuring website built for busy pet owners.",
    buttonLabel: "Plan your clinic website",
  },
  hero: { eyebrow: "Veterinary Web Design", before: "Web Design for ", accent: "Veterinary Clinics", after: " & Animal Hospitals", copy: "Help pet owners find you, book appointments online, and trust your practice before they ever walk in the door. We build websites that keep your schedule full." },
  metrics: [{ value: "88%", label: "of pet owners search online for a vet" }, { value: "2.7×", label: "avg increase in new patient signups" }, { value: "4.9★", label: "avg Google rating after launch" }, { value: "14 days", label: "average delivery time" }],
  problems: { eyebrow: "Pain Points We Solve", title: "Why Pet Owners Choose the Competitor Instead of You", copy: "Your skills as a vet speak for themselves — but if your website doesn't, you're losing patients every day.", items: [
    { title: "No Online Appointment Booking", copy: "Pet owners expect to book online at any hour. Without it, they may choose a clinic that makes scheduling easier." }, { title: "Emergency Info Is Buried", copy: "When a pet is sick after hours, owners need emergency phone numbers and instructions immediately." }, { title: "Care Quality Is Hard to See", copy: "Without doctor bios, staff photos, and patient stories, your website misses a chance to build trust." },
  ] },
  offerings: { title: "Everything Your Veterinary Website Needs to Convert", copy: "Make care information accessible and give pet owners a simple way to take action.", items: [
    { title: "Online Appointment Booking", copy: "Connect practice-management tools so owners can request or book appointments and receive reminders." }, { title: "Emergency Hours Banner", copy: "Keep urgent contact information and after-hours instructions visible and easy to reach." }, { title: "Doctor & Staff Profiles", copy: "Introduce veterinarians and technicians with photos, credentials, and personal pet stories." }, { title: "New Patient Forms", copy: "Let clients complete intake information before their first visit to make check-in smoother." }, { title: "Services by Pet Type", copy: "Create useful service paths for dogs, cats, exotic animals, and other patients you treat." }, { title: "Google Reviews Display", copy: "Show client feedback to build confidence before a new pet owner books." },
  ] },
  process: { title: "From Discovery to a Full Patient Schedule", copy: "A clear four-step process designed around your practice and the pet owners you serve.", steps: sharedProcessSteps },
  results: { eyebrow: "Typical Client Results", title: "Built for the Way Pet Owners Actually Search", copy: "We build sites that answer urgent questions, show up in local searches, and make booking straightforward.", items: [{ value: "2.7×", title: "New patient growth", copy: "Within the first 90 days of launch." }, { value: "4.9★", title: "Average Google rating", copy: "After automated review prompts go live." }, { value: "68%", title: "Bookings from mobile", copy: "Pet owners book from their phones." }] },
  faq: { title: "Veterinary Web Design Questions", items: [
    ["Can you integrate with my practice management software?", "We work with common systems including Avimark, Cornerstone, ezyVet, and ImproMed. The available booking and data connection depends on your system."], ["How long does it take to build a vet website?", "Most veterinary websites launch within 14–21 days, depending on scope, integrations, and how quickly content is approved."], ["Will my website show up on Google for local searches?", "Every site includes local SEO foundations such as relevant page content, structured data, Google Business Profile alignment, and performance improvements."], ["Can you include a pharmacy or prescription refill page?", "Yes. We can create a refill request page and link to your online pharmacy partner."],
  ] },
  pricing: createPricing([["5-page veterinary site", "Services list", "Appointment request form", "Pet care tips section", "Local SEO setup", "14-day delivery", "30 days support"], ["Up to 15 pages", "Online pet registration", "Appointment booking", "Vet team profiles", "Advanced local SEO", "30-day delivery", "60 days support"], ["Full veterinary hospital site", "Patient/pet portal", "Multi-doctor management", "Emergency info & hours", "Google/Meta ad setup", "45-day delivery", "90 days support"], ["Custom veterinary platform", "Practice management integration", "Multi-location management", "Client self-service portal", "Dedicated project manager", "60-day delivery", "12 months support"]]),
};
