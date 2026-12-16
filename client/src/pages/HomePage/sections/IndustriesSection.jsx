import { industries } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";
import { Link } from "react-router-dom";

const icons = ["⌂", "◈", "✳", "⌘"];

export function IndustriesSection({ showDirectoryLink = true }) {
  return (
    <section className="section section-industries">
      <div className="container">
        <SectionIntro eyebrow="Industries we serve" title="We know your industry." copy="We've built websites for 25+ industries across America. Choose yours to see exactly how we can help your specific type of business grow online." />
        <div className="industry-grid">
          {industries.map((group, idx) => (
            <article className="industry-card" key={group.group}>
              <div className={`industry-icon industry-icon-${idx}`}>{icons[idx]}</div>
              <h3>{group.group}</h3>
              <div className="industry-tags">{group.items.map((item) => {
                const name = typeof item === "string" ? item : item.name;
                return item.path
                  ? <Link key={item.path} to={item.path}>{name}</Link>
                  : <span key={name}>{name}</span>;
              })}</div>
            </article>
          ))}
        </div>
        {showDirectoryLink && (
          <Link className="industries-directory-link" to="/industries/">
            View all industries <span aria-hidden="true">↗</span>
          </Link>
        )}
        <p className="muted-note">And many more — we’ve worked across 25+ industries.</p>
      </div>
    </section>
  );
}
