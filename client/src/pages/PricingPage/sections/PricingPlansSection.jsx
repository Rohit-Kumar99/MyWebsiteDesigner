import { useState } from "react";
import { pricing } from "../../../data.js";
import { Arrow, ButtonLink } from "../../../components/ButtonLink.jsx";

export function PricingPlansSection() {
  const [category, setCategory] = useState("Web Design");
  const [cadence, setCadence] = useState("once");
  const plans = pricing[category][cadence];

  return (
    <section className="pricing-section">
      <div className="container">
        <div className="pricing-controls">
          <div className="pricing-categories" role="tablist" aria-label="Choose a service">
            {Object.keys(pricing).map((item) => (
              <button role="tab" aria-selected={category === item} className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>
            ))}
          </div>
          <div className="cadence-switch" role="group" aria-label="Billing frequency">
            <button className={cadence === "once" ? "active" : ""} onClick={() => setCadence("once")}>One-time</button>
            <button className={cadence === "monthly" ? "active" : ""} onClick={() => setCadence("monthly")}>Monthly retainer</button>
          </div>
        </div>
        <p className="pricing-context">{category} · {cadence === "once" ? "One-time project plans" : "Monthly, cancel anytime"}</p>
        <div className="plans-grid">
          {plans.map((item) => (
            <article className={`plan-card ${item.popular ? "popular" : ""}`} key={item.name}>
              {item.popular && <span className="popular-label">MOST POPULAR</span>}
              <p className="plan-category">{category}</p>
              <h2>{item.name}</h2>
              <p className="plan-price">{item.price}<small>{cadence === "monthly" ? "/mo" : ""}</small></p>
              <span className="plan-note">{cadence === "once" ? "One-time · No hidden fees" : "Monthly · Cancel anytime"}</span>
              <ul>{item.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
              <ButtonLink to={`/contact?service=${encodeURIComponent(category)}&budget=${encodeURIComponent(item.price)}`} secondary={!item.popular}>Get started <Arrow /></ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
