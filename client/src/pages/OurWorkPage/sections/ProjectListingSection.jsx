import { useState } from "react";
import { cases } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";
import { CaseCard } from "../../../components/CaseStudy.jsx";

const filters = ["All", "Web Design", "E-Commerce", "Digital Marketing"];

export function ProjectListingSection({ onOpen }) {
  const [filter, setFilter] = useState("All");
  const shown =
    filter === "All" ? cases : cases.filter((item) => item.category === filter);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="portfolio-heading">
          <SectionIntro
            eyebrow="Selected projects"
            title="A closer look at the work."
          />
          <div className="filter-pills" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="portfolio-grid">
          {shown.map((item) => (
            <CaseCard
              key={item.client}
              item={item}
              index={cases.indexOf(item)}
              onOpen={onOpen}
              featured
              imageSizes="(max-width: 700px) 100vw, (max-width: 1200px) 48vw, 42vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
