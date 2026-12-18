import { useState } from "react";
import { Arrow, ButtonLink } from "../../../components/ButtonLink.jsx";
import { LineIcon } from "../../../components/LineIcon.jsx";
import { assessmentQuestions } from "../assessmentQuestions.js";

export function AssessmentQuizSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const result = answers.reduce((sum, answer) => sum + answer, 0);
  const outcome = result <= 9
    ? { name: "AI Beginner", headline: "Start with one useful automation.", copy: "Choose a repeated task that slows your team down. A simple FAQ assistant or lead-capture workflow can help you learn what works before expanding." }
    : result <= 14
      ? { name: "AI Explorer", headline: "Connect the tools you already use.", copy: "Look for handoffs between inquiries, scheduling, and follow-up. A few connected workflows can reduce repetitive work and make response times more consistent." }
      : { name: "AI Adopter", headline: "Build on the systems that are working.", copy: "You have a foundation for smarter automation. Review where a tailored assistant, richer reporting, or cross-channel workflows could save more time." };

  function choose(index) {
    const next = [...answers];
    next[step] = index + 1;
    setAnswers(next);
    if (step < assessmentQuestions.length - 1) setStep(step + 1);
  }

  return (
    <section className="assessment-section">
      <div className="container assessment-wrap">
        {answers.length === assessmentQuestions.length ? (
          <div className="assessment-result">
            <span className="result-kicker">YOUR RESULT · SCORE {result}/20</span>
            <h2>{outcome.name}</h2>
            <div className="result-meter"><i style={{ width: `${result * 5}%` }} /></div>
            <h3>{outcome.headline}</h3><p>{outcome.copy}</p>
            <div className="assessment-actions">
              <button className="button" onClick={() => { setAnswers([]); setStep(0); }}>Retake assessment <Arrow /></button>
              <ButtonLink to="/contact" secondary>Talk through your next steps <Arrow /></ButtonLink>
            </div>
          </div>
        ) : (
          <div className="assessment-card">
            <div className="assessment-progress">
              <span>QUESTION {step + 1} OF {assessmentQuestions.length}</span>
              <div><i style={{ width: `${((step + 1) / assessmentQuestions.length) * 100}%` }} /></div>
            </div>
            <h2>{assessmentQuestions[step].prompt}</h2>
            <div className="answer-list">
              {assessmentQuestions[step].options.map((option, index) => (
                <button key={option} onClick={() => choose(index)}>
                  <span>{String.fromCharCode(65 + index)}</span>{option}<LineIcon name="arrowRight" size={16} className="answer-arrow" />
                </button>
              ))}
            </div>
            {step > 0 && <button className="back-step" onClick={() => setStep(step - 1)}><LineIcon name="arrowLeft" size={16} /> Back</button>}
          </div>
        )}
      </div>
    </section>
  );
}
