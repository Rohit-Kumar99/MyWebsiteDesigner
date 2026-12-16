import { Link } from "react-router-dom";
import { cases } from "../../../data.js";
import { Arrow } from "../../../components/ButtonLink.jsx";
import { SectionIntro } from "../../../components/SectionIntro.jsx";
import { CaseCard } from "../../../components/CaseStudy.jsx";

export function FeaturedWorkSection({ onOpen }) {
  return (
    <section className="section section-work">
      <div className="container">
        <div className="split-intro">
          <SectionIntro
            eyebrow="Selected work"
            title="Real results for real American businesses."
            copy="We don’t just build pretty websites. We build experiences that help businesses grow."
          />
          <Link className="text-link desktop-link" to="/our-work">
            View all projects <Arrow />
          </Link>
        </div>
        <div className="home-cases">
          {cases.slice(0, 2).map((item, index) => (
            <CaseCard
              key={item.client}
              item={item}
              index={index}
              onOpen={onOpen}
              featured
              imageSizes="(max-width: 700px) 100vw, 88vw"
            />
          ))}
        </div>
        <div className="mobile-centered">
          <Link className="text-link" to="/our-work">
            View all projects <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
