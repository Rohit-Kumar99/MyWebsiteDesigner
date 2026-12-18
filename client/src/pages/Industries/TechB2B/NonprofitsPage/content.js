import { createPricing } from "../../components/IndustryDetailPage.jsx";

export const nonprofitsContent = {
  name: "Nonprofit Web Design",
  shortName: "nonprofit",
  cta: {
    eyebrow: "Ready to bring more people behind your mission?",
    title: "Turn your story into support and action.",
    copy: "Help visitors understand your impact, find ways to give, and discover how they can take part in your work.",
    buttonLabel: "Plan your nonprofit website",
  },
  hero: {
    eyebrow: "Nonprofit Web Design",
    before: "Web Design for ",
    accent: "Nonprofits",
    after: " & Mission-Driven Organizations",
    copy: "Tell your story, show the impact of your work, and make it simple for supporters to donate, volunteer, and stay involved.",
  },
  metrics: [
    { value: "57%", label: "of donors research organizations online before giving" },
    { value: "2.4×", label: "average increase in online donations after a redesign" },
    { value: "$0", label: "Google Ad Grants media spend for eligible nonprofits" },
    { value: "18 days", label: "average delivery timeline" },
  ],
  problems: {
    eyebrow: "Common Problems",
    title: "Why Nonprofits Lose Supporters Online",
    copy: "Your website is often the first place a potential donor, volunteer, or community partner learns about your work.",
    items: [
      { title: "An Outdated Website Undercuts Trust", copy: "A dated or difficult-to-use site can make it harder for visitors to understand your mission and feel confident supporting it." },
      { title: "Volunteer and Event Information Is Hard to Find", copy: "When opportunities, dates, and sign-up details are scattered, interested people may not follow through." },
      { title: "Your Impact Story Is Not Clear", copy: "Supporters need to see who you serve, what changes, and how their contribution helps move the mission forward." },
    ],
  },
  offerings: {
    title: "A Nonprofit Website That Moves People to Act",
    copy: "Bring your mission, programs, and calls to action together in a clear and accessible experience.",
    items: [
      { title: "Online Donation Pages", copy: "Create a clear giving path and connect supported donation tools so supporters can contribute online." },
      { title: "Volunteer Sign-Up", copy: "Explain roles and requirements, then collect volunteer interest through a mobile-friendly form." },
      { title: "Impact & Program Pages", copy: "Show the communities you serve, the work you do, and the outcomes your programs pursue." },
      { title: "Events Calendar", copy: "Share fundraisers and community events with the dates, locations, and registration details people need." },
      { title: "Board & Team Profiles", copy: "Introduce leadership and staff to give supporters a better sense of the people behind the mission." },
      { title: "Reports & Newsletter", copy: "Publish annual reports and invite visitors to stay connected through your newsletter." },
    ],
  },
  process: {
    title: "From Mission to a Website That Inspires Action",
    copy: "A focused process that keeps your mission, audiences, and practical needs at the center.",
    steps: [
      { title: "Discovery", copy: "We learn your mission, programs, audiences, fundraising goals, and current ways people get involved." },
      { title: "Design", copy: "We shape a welcoming visual experience that tells your story and makes key actions easy to find." },
      { title: "Develop", copy: "We build program pages, donation and volunteer pathways, event details, and search foundations." },
      { title: "Launch", copy: "We test forms and giving paths, configure analytics, and prepare your team to manage the site." },
    ],
  },
  results: {
    title: "A Website That Helps Your Mission Reach Further",
    copy: "A clear, useful site can help supporters understand your work and take the next step toward it.",
    items: [
      { value: "2.4×", title: "More online donations", copy: "Average reported increase after nonprofit website redesigns." },
      { value: "57%", title: "Donors research online", copy: "A clear digital presence helps people evaluate an organization before giving." },
      { value: "One clear path", title: "For every supporter", copy: "Make it easier to give, volunteer, attend, or learn more." },
    ],
  },
  faq: {
    title: "Nonprofit Website Questions",
    items: [
      ["Can our site accept donations online?", "Yes. We can connect a supported donation platform or payment workflow and make giving actions easy to find."],
      ["Can volunteers sign up through the website?", "Yes. We can add volunteer opportunity pages and forms that collect the information your team needs."],
      ["Can you help us use Google Ad Grants?", "Eligible nonprofits may apply for the Google Ad Grants program. Eligibility and program terms are set by Google; we can help prepare landing pages and tracking for campaigns."],
      ["Can our team update events and reports after launch?", "Yes. We can build an editable content structure and show your team how to publish updates."],
    ],
  },
  pricing: createPricing([
    ["5-page nonprofit site", "Mission and programs overview", "Donation call to action", "Contact form", "Basic SEO setup", "14-day delivery", "30 days support"],
    ["Up to 15 pages", "Program and impact pages", "Donation and volunteer forms", "Events calendar", "Advanced SEO", "30-day delivery", "60 days support"],
    ["Full nonprofit website", "Donation platform connection", "Volunteer and event workflows", "Reports and resource library", "Campaign landing pages", "45-day delivery", "90 days support"],
    ["Custom nonprofit platform", "Multiple programs or locations", "Supporter portal planning", "Advanced integrations", "Dedicated project manager", "60-day delivery", "12 months support"],
  ]),
};
