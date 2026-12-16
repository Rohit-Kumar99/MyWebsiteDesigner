export function StorySection() {
  return (
    <section className="story-section section">
      <div className="container story-grid">
        <div>
          <p className="eyebrow">How we started</p>
          <h2>We saw a problem.<br /><em>We built the solution.</em></h2>
        </div>
        <div className="story-copy">
          <p>In 2018, our founder watched a family-owned dental practice spend $8,000 on a slow, generic website that ranked nowhere and generated no new patients.</p>
          <p>We set out to build a different kind of agency: one that pairs thoughtful design with a deep understanding of American small businesses. No offshore handoffs. No confusing jargon. No disappearing after launch.</p>
          <p>Today, we’ve helped more than 500 businesses across 47 states launch websites that generate leads, book appointments, and grow revenue.</p>
        </div>
      </div>
      <div className="container about-stat-row">
        <div><b>500+</b><span>Websites launched</span><small>Across 47 U.S. states</small></div>
        <div><b>$12M+</b><span>Client revenue generated</span><small>Tracked via analytics</small></div>
        <div><b>4.9★</b><span>Average client rating</span><small>Based on 200+ reviews</small></div>
        <div><b>Since 2018</b><span>In business</span><small>Built to keep improving</small></div>
      </div>
    </section>
  );
}
