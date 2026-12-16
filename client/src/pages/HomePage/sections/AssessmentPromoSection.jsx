import { Arrow, ButtonLink } from "../../../components/ButtonLink.jsx";

export function AssessmentPromoSection() {
  return (
    <section className="assessment-promo">
      <div className="container assessment-promo-card">
        <div>
          <p className="eyebrow">A free business tool</p>
          <h2>Is your business AI-ready?</h2>
          <p>Take a free five-question assessment and get a practical AI roadmap for your business in about three minutes.</p>
          <ButtonLink to="/ai-readiness">Take the free assessment <Arrow /></ButtonLink>
        </div>
        <div className="assessment-orbit" aria-hidden="true">
          <div className="assessment-score"><span>YOUR SCORE</span><b>AI<span>+</span></b><small>3 MIN · NO EMAIL</small></div>
          <i></i><i></i><i></i>
        </div>
      </div>
    </section>
  );
}
