import { team } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function TeamSection() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionIntro eyebrow="The team" title="The people behind your success." copy="A small, elite team of designers, developers, and growth strategists who are obsessed with helping U.S. businesses win online." />
        <div className="team-grid">
          {team.map((person, i) => (
            <article className="team-card" key={person.name}>
              <div className={`team-portrait team-${i}`}><span>{person.initials}</span></div>
              <div className="team-card-copy"><p className="eyebrow">{person.role}</p><h3>{person.name}</h3><p>{person.bio}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
