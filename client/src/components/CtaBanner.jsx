import { Arrow, ButtonLink } from "./ButtonLink.jsx";

export function CtaBanner({
  eyebrow = "Ready to get started?",
  title = "Let’s make your next move a good one.",
  copy = "Tell us what your business needs. We’ll reply with thoughtful questions and a practical next step.",
  buttonLabel = "Book a free discovery call",
  to = "/contact",
  className = "",
}) {
  return (
    <section className={`cta-banner ${className}`.trim()} aria-labelledby="site-cta-title">
      <div className="container cta-banner-inner">
        <div className="cta-banner-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="site-cta-title">{title}</h2>
          <p>{copy}</p>
        </div>
        <ButtonLink to={to}>
          {buttonLabel} <Arrow />
        </ButtonLink>
      </div>
    </section>
  );
}
