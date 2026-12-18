import { testimonials } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function TestimonialsSection({ activeQuote, setActiveQuote }) {
  return (
    <section className="section testimonial-section">
      <div className="container testimonial-container">
        <SectionIntro
          eyebrow="Client testimonials"
          title="Trusted by business owners across America."
          centered
        />
        <div className="quote-mark" aria-hidden="true">“</div>
        <div className="quote-stage" aria-live="polite">
          {testimonials.map((quote, idx) => (
            <article
              className={`quote-slide ${idx === activeQuote ? "active" : ""}`}
              key={quote.name}
            >
              <blockquote>{quote.quote}</blockquote>
              <div className="quote-author">
                <span className="avatar">{quote.initials}</span>
                <span><b>{quote.name}</b><small>{quote.title}</small></span>
                <span className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
              </div>
            </article>
          ))}
        </div>
        {testimonials.length > 1 && (
          <div className="quote-dots" aria-label="Choose testimonial">
            {testimonials.map((item, i) => (
              <button
                className={i === activeQuote ? "active" : ""}
                key={item.name}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setActiveQuote(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
