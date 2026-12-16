import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../../../components/PageHero.jsx";
import { ButtonLink, Arrow } from "../../../components/ButtonLink.jsx";
import { CtaBanner } from "../../../components/CtaBanner.jsx";
import { Footer } from "../../../components/SiteFooter.jsx";

export function IndustryDetailPage({ content }) {
  const [cadence, setCadence] = useState("once");
  const plans =
    cadence === "once" ? content.pricing.once : content.pricing.monthly;

  return (
    <>
      <main className="industry-detail-page">
        <PageHero
          className="page-hero-dark industry-detail-hero"
          eyebrow={content.hero.eyebrow}
          title={
            <>
              {content.hero.before}
              <em>{content.hero.accent}</em>
              {content.hero.after}
            </>
          }
          copy={content.hero.copy}
          actions={
            <>
              <ButtonLink to="/contact">
                {content.hero.primary || "Book a Free Discovery Call"}
              </ButtonLink>
              <ButtonLink to="/our-work" secondary>
                {content.hero.secondary || "See Our Work"} <Arrow />
              </ButtonLink>
            </>
          }
        />

        <section
          className="industry-metrics"
          aria-label={`${content.name} highlights`}
        >
          <div
            className={`container industry-metrics-grid industry-metrics-grid--${content.metrics.length}`}
          >
            {content.metrics.map((item) => (
              <div className="industry-metric" key={item.value}>
                <b>{item.value}</b>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section industry-problems">
          <div className="container">
            <div className="industry-heading">
              <p className="eyebrow">
                {content.problems.eyebrow || "Common Problems"}
              </p>
              <h2>{content.problems.title}</h2>
              <p>{content.problems.copy}</p>
            </div>
            <div className="industry-cards industry-problem-grid">
              {content.problems.items.map((item, i) => (
                <article className="industry-card-detail" key={item.title}>
                  <span className="industry-card-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-soft industry-offerings">
          <div className="container">
            <div className="industry-heading">
              <p className="eyebrow">What We Build</p>
              <h2>{content.offerings.title}</h2>
              <p>{content.offerings.copy}</p>
            </div>
            <div className="industry-cards industry-offering-grid">
              {content.offerings.items.map((item, i) => (
                <article className="industry-card-detail" key={item.title}>
                  <span className="industry-card-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section industry-process">
          <div className="container">
            <div className="industry-heading">
              <p className="eyebrow">Our Process</p>
              <h2>{content.process.title}</h2>
              <p>{content.process.copy}</p>
            </div>
            <div className="industry-process-grid">
              {content.process.steps.map((step, i) => (
                <article key={step.title}>
                  <span>STEP {String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="industry-results">
          <div className="container">
            <div className="industry-heading">
              <p className="eyebrow">
                {content.results.eyebrow || "Real Client Results"}
              </p>
              <h2>{content.results.title}</h2>
              <p>{content.results.copy}</p>
            </div>
            <div className="industry-results-grid">
              {content.results.items.map((item) => (
                <article key={item.value}>
                  <b>{item.value}</b>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {content.testimonial && (
          <section className="section industry-testimonial">
            <div className="container">
              <p className="eyebrow">Client Story</p>
              <blockquote>“{content.testimonial.quote}”</blockquote>
              <p>
                <strong>{content.testimonial.name}</strong>
                <span>{content.testimonial.title}</span>
              </p>
            </div>
          </section>
        )}

        <section className="section industry-faq">
          <div className="container industry-faq-layout">
            <div className="industry-heading">
              <p className="eyebrow">FAQ</p>
              <h2>{content.faq.title}</h2>
              <p>Clear answers for your next step.</p>
            </div>
            <div className="faq-list">
              {content.faq.items.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <span>+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="industry-pricing" id="pricing">
          <div className="container">
            <div className="industry-heading">
              <p className="eyebrow">Transparent Pricing</p>
              <h2>{content.pricing.title}</h2>
              <p>{content.pricing.copy}</p>
            </div>
            <div
              className="industry-cadence"
              role="group"
              aria-label="Pricing frequency"
            >
              <button
                className={cadence === "once" ? "active" : ""}
                onClick={() => setCadence("once")}
              >
                One-Time
              </button>
              <button
                className={cadence === "monthly" ? "active" : ""}
                onClick={() => setCadence("monthly")}
              >
                Monthly Retainer
              </button>
            </div>
            <div className="industry-pricing-grid">
              {plans.map((plan, i) => (
                <article
                  className={`industry-plan-card${plan.popular ? " popular" : ""}`}
                  key={plan.name}
                >
                  {plan.popular && (
                    <span className="industry-popular">MOST POPULAR</span>
                  )}
                  <p className="industry-plan-kind">
                    {cadence === "once" ? "Website build" : "Ongoing support"}
                  </p>
                  <h3>{plan.name}</h3>
                  <p className="industry-plan-price">
                    {plan.price}
                    {cadence === "monthly" && <small>/mo</small>}
                  </p>
                  <span className="industry-plan-note">
                    {cadence === "once"
                      ? "One-time · No hidden fees"
                      : "Monthly · Cancel anytime"}
                  </span>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <span aria-hidden="true">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    to={`/contact?service=${encodeURIComponent(content.name)}&budget=${encodeURIComponent(plan.price)}`}
                    secondary={!plan.popular}
                  >
                    Get Started <Arrow />
                  </ButtonLink>
                </article>
              ))}
            </div>
            <p className="industry-pricing-footnote">
              All projects are scoped with you before work begins.{" "}
              <Link to="/pricing">See full pricing details</Link>.
            </p>
          </div>
        </section>

        <CtaBanner
          eyebrow={`Ready to grow your ${content.shortName.toLowerCase()} business?`}
          title={`Build a website that works as hard as you do.`}
          buttonLabel="Book a free discovery call"
        />
      </main>
      <Footer />
    </>
  );
}

export const sharedProcessSteps = [
  {
    title: "Discovery",
    copy: "We learn about your business, ideal customers, service area, and goals before shaping the right website plan.",
  },
  {
    title: "Design",
    copy: "We create a custom visual direction around your brand and the decisions your customers need to make.",
  },
  {
    title: "Develop",
    copy: "We build and connect the pages, forms, booking tools, and search foundations your business needs.",
  },
  {
    title: "Launch",
    copy: "We test across devices, launch your site, and make sure you know how to manage it with confidence.",
  },
];

export function createPricing(customFeatures) {
  return {
    title: "Website Packages",
    copy: "One-time builds and ongoing monthly plans, with clear scope and no hidden fees.",
    once: [
      { name: "Starter", price: "$1,497", features: customFeatures[0] },
      {
        name: "Growth",
        price: "$2,997",
        popular: true,
        features: customFeatures[1],
      },
      { name: "Scale", price: "$5,997", features: customFeatures[2] },
      { name: "Enterprise", price: "$9,997", features: customFeatures[3] },
    ],
    monthly: [
      {
        name: "Maintain",
        price: "$297",
        features: [
          "Monthly security scans",
          "Software & plugin updates",
          "Daily automated backups",
          "Uptime monitoring",
          "2 content updates/month",
        ],
      },
      {
        name: "Grow",
        price: "$597",
        features: [
          "Everything in Maintain",
          "Monthly SEO performance report",
          "1 blog post/month",
          "Google Analytics review",
          "Keyword ranking tracking",
        ],
      },
      {
        name: "Perform",
        price: "$997",
        popular: true,
        features: [
          "Everything in Grow",
          "3 blog posts/month",
          "Local SEO optimization",
          "Quarterly CRO audit",
          "Google Business updates",
          "Page speed monitoring",
        ],
      },
      {
        name: "Partner",
        price: "$1,997",
        features: [
          "Everything in Perform",
          "4 blog posts/month",
          "Full SEO campaign",
          "Paid ads management",
          "Priority 24/7 support",
          "Dedicated account manager",
        ],
      },
    ],
  };
}
