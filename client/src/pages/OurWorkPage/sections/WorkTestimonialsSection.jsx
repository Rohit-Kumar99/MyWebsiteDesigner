import { workTestimonials } from "../../../data.js";
import { SectionIntro } from "../../../components/SectionIntro.jsx";

export function WorkTestimonialsSection() {
  return (
    <section className="section section-soft">
      <div className="container">
        <SectionIntro
          eyebrow="Client love"
          title="What Our Clients Say"
          centered
        />
        <div className="testimonial-cards">
          {workTestimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <span className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote>“{item.quote}”</blockquote>
              <div className="testimonial-attribution">
                <span className="testimonial-avatar" aria-hidden="true">{item.initials}</span>
                <span>
                  <b>{item.name}</b>
                  <small>{item.title}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
