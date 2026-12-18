export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Our work", to: "/our-work" },
  { label: "About", to: "/about" },
  { label: "Pricing", to: "/pricing" },
];

export const services = [
  {
    number: "01",
    name: "Web design",
    path: "/services/web-design",
    title: "A first impression that earns trust.",
    description:
      "Custom, conversion-optimized designs that make your brand unforgettable — built mobile-first, pixel-perfect, and tailored to your industry.",
    icon: "sparkle",
  },
  {
    number: "02",
    name: "Web development",
    path: "/services/web-development",
    title: "Fast, solid, and ready to grow.",
    description:
      "Rock-solid, blazing-fast websites built on the platforms that power your business — secure, scalable, and maintained by our U.S. team.",
    icon: "monitor",
  },
  {
    number: "03",
    name: "Digital marketing",
    path: "/services/digital-marketing",
    title: "The right people, finding you.",
    description:
      "SEO, Google Ads, social media, and content marketing that drives real traffic and turns it into revenue — not just vanity metrics.",
    icon: "activity",
  },
  {
    number: "04",
    name: "AI solutions",
    path: "/services/ai-solutions",
    title: "More time for the work that matters.",
    description:
      "AI chatbots, automated lead follow-up, and smart tools that save your team hours every week and convert more visitors into paying customers.",
    icon: "sparkle",
  },
];

export const stats = [
  { value: "500+", label: "Websites built" },
  { value: "47", label: "States with clients" },
  { value: "4.9★", label: "Average client rating" },
  { value: "21", suffix: " days", label: "Average delivery time" },
  { value: "12", suffix:"M+", label:"Client revenue generated"},
];

export const clients = [
  { name: "Premier Realty Group", place: "Austin, TX", result: "+340%" },
  { name: "Peak HVAC Services", place: "Phoenix, AZ", result: "2.4×" },
  { name: "Meridian Law Group", place: "Chicago, IL", result: "4×" },
  { name: "FitLife Gym", place: "Denver, CO", result: "3.1×" },
];

export const cases = [
  {
    industry: "Real estate",
    client: "Premier Realty Group",
    city: "Austin, TX",
    category: "Web Design",
    tone: "blue",
    metrics: [
      ["340%", "more leads in the first 60 days"],
      ["2.1×", "increase in mobile time-on-site"],
      ["#1", "Google ranking for Austin real estate agent"],
    ],
  },
  {
    industry: "Dental",
    client: "Austin Family Dental",
    city: "Austin, TX",
    category: "Web Design",
    tone: "mint",
    metrics: [
      ["$180K", "in new patient revenue in the first year"],
      ["94", "new patients booked via website in month 1"],
      ["28%", "conversion rate on the new patient form"],
    ],
  },
  {
    industry: "HVAC",
    client: "Peak HVAC Services",
    city: "Phoenix, AZ",
    category: "Digital Marketing",
    tone: "peach",
    metrics: [
      ["2.4×", "service calls booked in Q1 vs. prior year"],
      ["61%", "of calls now attributed to organic Google"],
      ["18s", "average time to reach emergency call button"],
    ],
  },
  {
    industry: "Legal",
    client: "Meridian Law Group",
    city: "Chicago, IL",
    category: "Digital Marketing",
    tone: "violet",
    metrics: [
      ["4×", "consultation bookings within 90 days of launch"],
      ["67%", "reduction in cost per lead vs. previous site"],
      ["Top 3", "Google rankings for 8 practice area keywords"],
    ],
  },
  {
    industry: "Restaurant",
    client: "Pacific Rim Restaurant",
    city: "Seattle, WA",
    category: "E-Commerce",
    tone: "lemon",
    metrics: [
      ["38%", "of total revenue now comes from online orders"],
      ["3.2×", "more reservations in the first 30 days"],
      ["$0", "third-party commission fees saved monthly"],
    ],
  },
  {
    industry: "Fitness",
    client: "FitLife Gym Chain",
    city: "Denver, CO",
    category: "Digital Marketing",
    tone: "sky",
    metrics: [
      ["3.1×", "more membership signups vs. prior quarter"],
      ["52%", 'of new members cite "found us online" on intake form'],
      ["210%", "ROI on website investment in first 6 months"],
    ],
  },
];

export const industries = [
  {
    group: "Local & home services",
    items: [
      { name: "Real estate", path: "/industries/web-design-for-real-estate" },
      { name: "Contractors", path: "/industries/web-design-for-contractors" },
      { name: "HVAC & plumbing", path: "/industries/web-design-for-hvac" },
      { name: "Auto dealers", path: "/industries/web-design-for-auto-dealers" },
      { name: "Salons & spas", path: "/industries/web-design-for-salons" },
      { name: "Gyms & fitness", path: "/industries/web-design-for-gyms" },
      { name: "Veterinary clinics", path: "/industries/web-design-for-vets" },
    ],
  },
  {
    group: "Professional services",
    items: [
      { name: "Law firms", path: "/industries/web-design-for-law-firms" },
      { name: "Accounting & finance", path: "/industries/web-design-for-accountants" },
      { name: "Healthcare", path: "/industries/web-design-for-healthcare" },
      { name: "Dental practices", path: "/industries/web-design-for-dental" },
      { name: "Insurance", path: "/industries/web-design-for-insurance" },
      { name: "Consultants", path: "/industries/web-design-for-consultants" },
      { name: "Architects & design", path: "/industries/web-design-for-architects" },
    ],
  },
  {
    group: "Retail & hospitality",
    items: [
      { name: "Retail & e-commerce", path: "/industries/web-design-for-retail" },
      { name: "Restaurants", path: "/industries/web-design-for-restaurants" },
      { name: "Hotels & motels", path: "/industries/web-design-for-hotels" },
      { name: "Travel agencies", path: "/industries/web-design-for-travel" },
      { name: "Event planners", path: "/industries/web-design-for-events" },
      { name: "Photographers", path: "/industries/web-design-for-photographers" },
    ],
  },
  {
    group: "Tech & B2B",
    items: [
      { name: "SaaS & tech", path: "/industries/web-design-for-saas" },
      { name: "Manufacturing", path: "/industries/web-design-for-manufacturing" },
      { name: "Logistics & trucking", path: "/industries/web-design-for-logistics" },
      { name: "Education", path: "/industries/web-design-for-education" },
      { name: "Nonprofits", path: "/industries/web-design-for-nonprofits" },
    ],
  },
];

export const testimonials = [
  {
    quote:
      "We went from 3 website leads a month to over 40 in 60 days. The site they built looks better than anything I'd seen in our market, and it actually converts. The ROI was immediate — I wish I'd done this three years ago.",
    name: "James Thornton",
    title: "Managing Broker, Premier Realty Group · Austin, TX",
    initials: "JT",
  },
];

export const workTestimonials = [
  {
    quote:
      "MyWebsiteDesigner.US completely transformed our online presence. Within 60 days of launching our new site, we had more leads than the entire previous year. The team was professional, responsive, and genuinely cared about our success. Best investment we've made in years.",
    name: "James Britten",
    title: "Owner, Premier Realty Group — Austin, TX",
    initials: "JB",
  },
  {
    quote:
      "We were skeptical about investing in a new website, but the ROI was undeniable. In the first 12 months, we brought in $180K in new patient revenue that we can directly attribute to our website. The team understood our industry and built something that actually works.",
    name: "Dr. Diana Morales",
    title: "Owner, Austin Family Dental — Austin, TX",
    initials: "DM",
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Domain",
    copy: "We start with your domain, brand positioning, and goal-setting — making sure everything we build is aligned to generate results.",
  },
  {
    n: "02",
    title: "Design",
    copy: "We create a custom design tailored to your brand and industry — you approve every detail before we write a single line of code.",
  },
  {
    n: "03",
    title: "Develop",
    copy: "We build your site, integrate all your tools, optimize for speed and SEO, and test on every device and browser.",
  },
  {
    n: "04",
    title: "Launch",
    copy: "We launch, submit to Google, and provide 30–90 days of support so your site keeps performing long after go-live day.",
  },
];

export const aboutProcessSteps = [
  {
    n: "01",
    title: "Discovery Call",
    copy: "We spend 30 minutes understanding your business, goals, target audience, and competitors. This shapes everything that follows.",
  },
  {
    n: "02",
    title: "Strategy & Design",
    copy: "We create a custom sitemap, wireframes, and design mockups. You approve the look before we write a single line of code.",
  },
  {
    n: "03",
    title: "Build & Review",
    copy: "Our developers build your site, integrate all tools, and run performance testing. You get two rounds of revisions included.",
  },
  {
    n: "04",
    title: "Launch & Grow",
    copy: "We handle your launch, submit your sitemap, and set up analytics. Then we monitor and optimize for the months ahead.",
  },
];

export const values = [
  {
    title: "Results over Aesthetics",
    copy: "A beautiful website that doesn't generate leads is just art. We design for conversion first — every element has a purpose, from the headline to the CTA button placement. Your site should be working for you around the clock.",
  },
  {
    title: "Speed without compromise",
    copy: "We deliver fast — but never at the cost of quality. Our process is lean, our team is focused, and we've built systems that let us create exceptional websites in weeks, not months. Your timeline matters to us.",
  },
  {
    title: "Radical transparency",
    copy: "You'll always know exactly what's happening with your project, what you're paying for, and why. No hidden fees. No surprise invoices. No confusing agency speak. We communicate in plain English and treat you like a partner.",
  },
  {
    title: "Long-term partnership",
    copy: "We don't disappear after launch day. Our best clients have been with us for years — because we keep showing up, making improvements, and helping them grow. We're not a vendor. We're your digital growth partner.",
  },
];

// Didn't change the team as content was good and clean
export const team = [
  {
    initials: "SM",
    name: "Sarah Mitchell",
    role: "Design Director",
    bio: "12 years of UI/UX experience across New York and Austin agencies. Sarah guides visual design and brand strategy, with more than 200 small-business projects art-directed.",
  },
  {
    initials: "MC",
    name: "Marcus Chen",
    role: "Lead Developer",
    bio: "A full-stack developer with four years at a Silicon Valley SaaS company. Marcus focuses on performance-first development, custom integrations, technical architecture, and deployment.",
  },
  {
    initials: "JH",
    name: "Jordan Hayes",
    role: "Growth Strategist",
    bio: "Jordan brings 8 years of digital marketing experience and has managed more than $4M in Google and Meta ad spend. He focuses on SEO, conversion improvement, and turning traffic into revenue.",
  },
];

const plan = (name, price, features, popular = false) => ({
  name,
  price,
  features,
  popular,
});
export const pricing = {
  "Web Design": {
    once: [
      plan("Essential", "$1,497", [
        "Up to 5 pages",
        "Mobile responsive design",
        "Basic on-page SEO",
        "Contact form + email alerts",
        "Google Analytics setup",
        "14-day delivery",
        "30 days post-launch support",
      ]),
      plan(
        "Growth",
        "$2,997",
        [
          "Up to 15 pages",
          "100% custom design (no templates)",
          "Advanced SEO + blog/CMS",
          "Page speed optimization",
          "Conversion rate optimization",
          "30-day delivery",
          "60 days post-launch support",
        ],
        true,
      ),
      plan("Scale", "$5,997", [
        "Unlimited pages",
        "Shopify or WooCommerce",
        "Full brand identity package",
        "Professional copywriting",
        "Google & Meta ad campaign setup",
        "45-day delivery",
        "90 days post-launch support",
      ]),
      plan("Enterprise", "$9,997", [
        "Everything in Scale",
        "Custom web app features",
        "Multilingual site support",
        "Full design system + style guide",
        "Dedicated project manager",
        "60-day delivery",
        "12 months post-launch support",
      ]),
    ],
    monthly: [
      plan("Maintain", "$297", [
        "Monthly security scans",
        "Software & plugin updates",
        "Daily automated backups",
        "Uptime monitoring",
        "2 content updates/month",
      ]),
      plan("Grow", "$597", [
        "Everything in Maintain",
        "Monthly SEO performance report",
        "1 new blog post/month",
        "Google Analytics review",
        "Keyword ranking tracking",
      ]),
      plan(
        "Perform",
        "$997",
        [
          "Everything in Grow",
          "3 blog posts/month",
          "Local SEO optimization",
          "Quarterly CRO audit",
          "Google Business updates",
          "Page speed monitoring",
        ],
        true,
      ),
      plan("Partner", "$1,997", [
        "Everything in Perform",
        "4 blog posts/month",
        "Full SEO campaign",
        "Paid ads management",
        "Priority 24/7 support",
        "Dedicated account manager",
      ]),
    ],
  },
  "Web Development": {
    once: [
      plan("Starter", "$1,997", [
        "WordPress or Webflow",
        "Up to 5 pages",
        "Contact form + 1 integration",
        "Staging environment",
        "Mobile responsive",
        "14-day delivery",
        "30 days support",
      ]),
      plan(
        "Professional",
        "$3,997",
        [
          "Up to 20 pages",
          "Custom functionality",
          "3 API integrations",
          "CMS + admin panel",
          "Staging + QA testing",
          "30-day delivery",
          "60 days support",
        ],
        true,
      ),
      plan("E-Commerce", "$6,997", [
        "Full online store build",
        "Payment gateway setup",
        "Inventory management",
        "Product catalog + filtering",
        "Order management dashboard",
        "45-day delivery",
        "90 days support",
      ]),
      plan("Enterprise", "$12,997", [
        "Custom web application",
        "Unlimited integrations",
        "Team accounts + roles",
        "Custom admin dashboard",
        "Advanced analytics + reporting",
        "60-day delivery",
        "12 months support",
      ]),
    ],
    monthly: [
      plan("Support", "$397", [
        "Bug fixes & patches",
        "Security updates",
        "Plugin maintenance",
        "Monthly code backup",
        "Email support",
      ]),
      plan("Dev Care", "$797", [
        "Everything in Support",
        "4 dev hours/month",
        "Performance monitoring",
        "Monthly dev report",
        "Priority support",
      ]),
      plan(
        "Dev Partner",
        "$1,497",
        [
          "Everything in Dev Care",
          "10 dev hours/month",
          "New features monthly",
          "API integrations",
          "Dedicated developer",
        ],
        true,
      ),
      plan("Dev Agency", "$2,997", [
        "24 dev hours/month",
        "Unlimited support tickets",
        "New features & integrations",
        "Custom builds",
        "Weekly dev meetings",
      ]),
    ],
  },
  "Digital Marketing": {
    once: [
      plan("Launch Kit", "$1,997", [
        "SEO audit + keyword research",
        "Google Business Profile setup",
        "5 keyword-optimized pages",
        "Meta tags + schema markup",
        "Analytics + Search Console",
        "14-day delivery",
      ]),
      plan(
        "SEO Foundation",
        "$2,997",
        [
          "Launch Kit included",
          "10 keyword-optimized pages",
          "Local citation building",
          "Starter link building",
          "3-month content calendar",
          "30-day delivery",
        ],
        true,
      ),
      plan("Paid Ads Launch", "$4,997", [
        "Google Ads + Meta Ads setup",
        "Audience targeting & segments",
        "60-day campaign management",
        "Landing page optimization",
        "Weekly performance reports",
        "45-day delivery",
      ]),
      plan("Full Funnel", "$7,997", [
        "All above included",
        "Email marketing setup",
        "5 automation workflows",
        "Lead scoring + CRM setup",
        "Full funnel analytics",
        "60-day delivery",
      ]),
    ],
    monthly: [
      plan("Local SEO", "$597", [
        "Google Business management",
        "Local citation cleanup",
        "2 blog posts/month",
        "Monthly ranking report",
        "Review monitoring",
      ]),
      plan("SEO + Content", "$997", [
        "Local SEO included",
        "4 blog posts/month",
        "Link building (5/month)",
        "Keyword ranking tracking",
        "Competitor analysis",
      ]),
      plan(
        "Growth Marketing",
        "$1,997",
        [
          "SEO + Content included",
          "Google Ads management",
          "Meta Ads management",
          "Email newsletters (4/month)",
          "Full monthly reporting",
        ],
        true,
      ),
      plan("Agency Retainer", "$3,497", [
        "All channels managed",
        "SEO + Paid + Email + Social",
        "8 blog posts/month",
        "2 video content pieces/month",
        "Dedicated account team",
        "Weekly strategy calls",
      ]),
    ],
  },
  "AI Solutions": {
    once: [
      plan("AI Starter", "$2,497", [
        "AI chatbot for your website",
        "Lead capture automation",
        "FAQ bot setup",
        "Email + CRM integration",
        "14-day delivery",
        "30 days support",
      ]),
      plan(
        "AI Professional",
        "$4,997",
        [
          "Custom AI chatbot",
          "3 workflow automations",
          "CRM + calendar integration",
          "Analytics dashboard",
          "Staff training (1 session)",
          "30-day delivery",
          "60 days support",
        ],
        true,
      ),
      plan("AI Business", "$8,997", [
        "Fine-tuned AI model",
        "6 workflow automations",
        "Multi-channel deployment",
        "Full CRM integration",
        "Staff training (3 sessions)",
        "45-day delivery",
        "90 days support",
      ]),
      plan("AI Enterprise", "$14,997", [
        "Custom AI models",
        "Unlimited automations",
        "Data pipeline setup",
        "Enterprise integrations",
        "Ongoing optimization",
        "60-day delivery",
        "12 months support",
      ]),
    ],
    monthly: [
      plan("AI Maintain", "$497", [
        "AI chatbot monitoring",
        "Model performance updates",
        "Monthly usage reports",
        "Bug fixes + support",
        "Email support",
      ]),
      plan("AI Grow", "$997", [
        "AI Maintain included",
        "1 new automation/month",
        "Chatbot optimization",
        "A/B testing",
        "Priority support",
      ]),
      plan(
        "AI Perform",
        "$1,997",
        [
          "2 new automations/month",
          "Dedicated AI engineer",
          "Custom model updates",
          "New integrations monthly",
          "Weekly reporting",
        ],
        true,
      ),
      plan("AI Partner", "$3,997", [
        "Dedicated AI team",
        "Unlimited automations",
        "Custom model retraining",
        "Full AI roadmap",
        "Weekly strategy calls",
        "24/7 priority support",
      ]),
    ],
  },
};

export const included = [
  "SSL certificate (HTTPS)",
  "Mobile responsive design",
  "Google Analytics setup",
  "1 year hosting included",
  "Sitemap & robots.txt",
  "Basic on-page SEO",
];

export const faqs = [
  [
    "What if I am not happy with the result?",
    "We stand behind our work with a 30-day money-back guarantee. If you're not satisfied with the final product within 30 days of delivery, we'll refund you in full — no questions asked. We also include two rounds of revisions in every plan to make sure we get it right before delivery.",
  ],
  [
    "Can I upgrade my plan later?",
    "Absolutely. Many clients start with the Starter or Growth plan and upgrade as their business grows. We'll apply a credit toward your upgrade based on what you've already paid. Just reach out to your account manager to discuss options",
  ],
  [
    "Do you offer payment plans?",
    "Yes. We offer a simple 50/50 payment split — 50% due at project kickoff and 50% due at launch. For the Scale plan, we can arrange a 3-payment schedule. We accept all major credit cards, ACH bank transfer, and PayPal.",
  ],
  [
    "What is not included in these plans?",
    "The one-time plans cover design, development, and launch. Ongoing services like monthly SEO, content creation, paid ad management, and website maintenance are available as optional add-ons or through our monthly retainer packages. We're always transparent about what's in scope before we start.",
  ],
];

export const privacySections = [
  [
    "1. Introduction",
    "This Privacy Policy explains how MyWebsiteDesigner.US collects, uses, discloses, and safeguards information when you visit the website or engage its services.",
  ],
  [
    "2. Information We Collect",
    "The source policy lists contact details submitted through forms, usage data such as pages visited and device type, and cookies or similar tracking technologies.",
  ],
  [
    "3. How We Use Your Information",
    "Information is used to respond to inquiries, provide services, send project communications, improve the website and services, send marketing with consent, and meet legal obligations.",
  ],
  [
    "4. Cookies",
    "The source policy describes essential, analytics, and marketing cookies. Visitors can disable cookies in browser settings, though some functionality may be affected.",
  ],
  [
    "5. Third-Party Services",
    "The source policy names Google Analytics, Google Ads, HubSpot CRM, Calendly, and Stripe. It states personal data is not sold to third parties.",
  ],
  [
    "6. Data Security",
    "The policy describes commercially reasonable safeguards and notes that no internet transmission or electronic storage method can be guaranteed completely secure.",
  ],
  [
    "7. Your Rights",
    "Depending on location, visitors may request access, correction, deletion, or opt out of marketing. Contact info@mywebsitedesigner.us for privacy requests.",
  ],
  [
    "8. Children’s Privacy",
    "The site is not directed to children under 13 and says it does not knowingly collect their personal information.",
  ],
  [
    "9. Changes to This Policy",
    "The source policy says material changes will be posted on the website with an updated effective date.",
  ],
  [
    "10. Contact Us",
    "Questions about the policy can be sent to info@mywebsitedesigner.us. The source page does not provide a phone number or mailing address.",
  ],
];

export const termsSections = [
  [
    "1. Acceptance of Terms",
    "Use of the website or services is subject to these terms and applicable laws. The source terms describe them as an agreement between the client and MyWebsiteDesigner.US.",
  ],
  [
    "2. Services",
    "Services include web design, development, digital marketing, AI solutions, and related work. Deliverables, timelines, and pricing are set out in project proposals and service agreements.",
  ],
  [
    "3. Payment Terms",
    "The source terms describe a 50% deposit, a remaining balance before launch or transfer, USD pricing, and payment methods. Specific project agreements may vary.",
  ],
  [
    "4. Intellectual Property",
    "The source terms state that custom project assets transfer to the client after full payment, while third-party assets remain subject to their own licenses.",
  ],
  [
    "5. Client Responsibilities",
    "Clients provide accurate business information and materials, timely feedback, platform access, and content they have the right to publish.",
  ],
  [
    "6. Limitation of Liability",
    "The source terms discuss limits on liability and state that case-study outcomes are not guarantees of future business results.",
  ],
  [
    "7. Satisfaction Guarantee",
    "The source terms describe a 30-day satisfaction guarantee for work within the agreed scope, with remedies subject to the project agreement.",
  ],
  [
    "8. Termination",
    "The source terms describe written notice, payment for completed work, and delivery of completed work product after payment.",
  ],
  [
    "9. Governing Law",
    "The source terms identify the State of Texas and courts in Travis County, Texas, and call for an attempt at informal dispute resolution.",
  ],
  [
    "10. Contact",
    "Questions about the terms can be sent to info@mywebsitedesigner.us.",
  ],
];
