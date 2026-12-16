import { ButtonLink } from "../../../components/ButtonLink.jsx";

const proofPoints = [
  ["21", "Days to launch", "A focused process gets a complete, production-quality website live in 21 days or less."],
  ["500+", "Sites built", "More than 500 websites launched across 25+ industries and 47 states."],
  ["4.9★", "Average rating", "Clients value responsive communication, thoughtful design, and measurable results."],
  ["$0", "Hidden fees", "Flat-rate pricing and a clear scope. You know exactly what is included."],
  ["100%", "U.S.-based team", "Designers, developers, and project managers available in U.S. business hours."],
  ["30-day", "Money-back guarantee", "A straightforward guarantee backs our confidence in the work."],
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
