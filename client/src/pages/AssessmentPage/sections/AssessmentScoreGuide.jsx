import { SectionIntro } from "../../../components/SectionIntro.jsx";

const scoreLevels = [
  { name: "AI Beginner", score: "5–9" },
  { name: "AI Explorer", score: "10–14" },
  { name: "AI Adopter", score: "15–20" },
];

export function AssessmentScoreGuide() {
  return (
    <section className="section">
      <div className="container assessment-explainer">
        <SectionIntro eyebrow="Your score" title="A useful starting point, not a verdict." copy="The assessment is designed to help identify where practical automation might support your day-to-day work. Each result includes an action plan for your current stage." />
        <div className="score-levels">
          {scoreLevels.map((item, i) => <div key={item.name}><span>0{i + 1}</span><b>{item.name}</b><small>Score {item.score}</small></div>)}
        </div>
      </div>
    </section>
  );
}
