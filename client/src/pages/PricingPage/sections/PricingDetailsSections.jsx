import { faqs, included } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function PricingDetailsSections() {
  return (
    <>
      <section className="section section-soft included-section">
        <div className="container included-layout">
          <SectionIntro eyebrow="Every plan includes" title="The essentials, already covered." copy="A professional website needs a strong foundation. These are part of every plan." />
          <div className="included-list">
            {included.map((item) => (
              <span key={item}>
                <i aria-hidden="true">✔️</i>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-layout">
          <SectionIntro eyebrow="Common questions" title="A little more clarity." />
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
