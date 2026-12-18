import { Arrow, ButtonLink } from "../../../components/ButtonLink.jsx";
import { HeroVisual } from "../../../components/HeroVisual.jsx";
import { StatStrip } from "../../../components/StatStrip.jsx";

export function HomeHeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-pill"><i></i> Serving all 50 states · U.S.-based team</p>
          <h1>The website your business <em>deserves.</em></h1>
          <p className="hero-lede">We design and build high-converting websites for American small businesses — fast, beautiful, and built to generate real leads from day one.</p>
          <div className="hero-actions">
            <ButtonLink to="/contact">Book a free discovery call</ButtonLink>
            <ButtonLink to="/our-work" secondary>See our work <Arrow /></ButtonLink>
          </div>
          <div className="trust-notes">
            <span><i aria-hidden="true">✓</i> No long-term contracts</span>
            <span><i aria-hidden="true">✓</i> 30-day money-back guarantee</span>
            <span><i aria-hidden="true">✓</i> Delivered in 21 days</span>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="container hero-stats"><StatStrip /></div>
    </section>
  );
}
