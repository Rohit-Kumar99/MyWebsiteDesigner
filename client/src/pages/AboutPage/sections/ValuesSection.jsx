import { values } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function ValuesSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionIntro eyebrow="What we stand for" title="Our core values." copy="These aren't words on a poster. They're the principles that guide every decision we make for every client we serve." />
        <div className="value-grid">
          {values.map((item, index) => (
            <article className="value-card" key={item.title}>
              <span>0{index + 1}</span><h3>{item.title}</h3><p>{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
