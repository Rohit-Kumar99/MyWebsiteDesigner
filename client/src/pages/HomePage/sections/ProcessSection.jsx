import { processSteps } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function ProcessSection() {
  return (
    <section className="process-section home-process-section">
      <div className="container">
        <SectionIntro eyebrow="How it works" title="From first call to live website in four steps." copy="A clear path from the first conversation to a launch you can feel good about." light />
        <div className="process-grid">
          {processSteps.map((step) => <article className="process-card" key={step.n}><span className="step-number">{step.n}</span><div className="step-line"></div><h3>{step.title}</h3><p>{step.copy}</p></article>)}
        </div>
      </div>
    </section>
  );
}
