import { ButtonLink } from "../../../components/ButtonLink.jsx";

const proofPoints = [
  ["21", "Days to launch", "Most agencies take 3–6 months. We deliver a complete, production-quality website in 21 days or less — without cutting corners."],
  ["500+", "Sites built", "Over 500 websites launched for clients in 47 states across 25+ industries. We've refined our process until it's repeatable, fast, and reliable."],
  ["4.9★", "Average rating", "Our clients rate us 4.9 out of 5 stars — driven by responsive communication, beautiful work, and measurable results."],
  ["$0", "Hidden fees", "Transparent, flat-rate pricing. No surprises, no change-order games, no inflated retainers. You know exactly what you're getting."],
  ["100%", "U.S.-based team", "Every designer, developer, and project manager on your site is based in the United States — available during your business hours, speaking your language."],
  ["30-day", "Money-back guarantee", "If we don't deliver a website you love, you get your money back. No questions asked. That's how confident we are in our work."],
];

export function ProofSection() {
  return (
    <section className="section section-proof">
      <div className="container proof-layout">
        <div className="proof-head">
          <p className="eyebrow">Why MyWebsiteDesigner.US</p>
          <h2>Built different.<br />Built for America.</h2>
          <p>Good work is only the beginning. We make the process clear, the launch quick, and the value easy to see.</p>
          <ButtonLink to="/about" secondary>Meet the team</ButtonLink>
        </div>
        <div className="proof-grid">
          {proofPoints.map(([value, title, copy]) => (
            <article className="proof-card " key={title}>
              <b>{value}</b>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
