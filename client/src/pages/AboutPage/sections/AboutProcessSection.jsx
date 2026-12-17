import { aboutProcessSteps } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function AboutProcessSection() {
  return (
    <section className="process-section about-process-section">
      <div className="container">
        <SectionIntro eyebrow="How we work" title="Our four-step process." copy="A clear, transparent process from first call to launch day — and beyond." light />
        <div className="process-grid">
          {aboutProcessSteps.map((step) => (
            <article className="process-card" key={step.n}>
              <span className="step-number">{step.n}</span><div className="step-line"></div><h3>{step.title}</h3><p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
