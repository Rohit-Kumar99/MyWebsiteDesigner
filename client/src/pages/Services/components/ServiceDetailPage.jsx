import { ButtonLink } from "../../../components/ButtonLink.jsx";
import { PageHero } from "../../../components/PageHero.jsx";
import { CtaBanner } from "../../../components/CtaBanner.jsx";

export function ServiceDetailPage({ content }) {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="service-detail-page">
        <PageHero
          className="page-hero-dark service-detail-hero"
          eyebrow={content.hero.eyebrow}
          title={<>{content.hero.titleBefore}<em>{content.hero.titleAccent}</em>{content.hero.titleAfter}</>}
          copy={content.hero.copy}
          actions={
            <>
              <ButtonLink to={content.hero.primary.to}>{content.hero.primary.label}</ButtonLink>
              <ButtonLink to={content.hero.secondary.to} secondary>{content.hero.secondary.label}</ButtonLink>
            </>
          }
        />

        <section className="service-metrics" aria-label={`${content.name} highlights`}>
          <div className="container service-metrics-grid">
            {content.metrics.map((metric) => (
              <div className="service-metric" key={metric.value}>
                <b>{metric.value}</b>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section service-offerings-section">
          <div className="container">
            <div className="service-section-heading">
              <p className="eyebrow">{content.offerings.eyebrow}</p>
              <h2>{content.offerings.title}</h2>
              <p>{content.offerings.copy}</p>
            </div>
            <div className="service-offerings-grid">
              {content.offerings.items.map((item, index) => (
                <article className="service-offering-card" key={item.title}>
                  <span className="service-offering-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-approach-section">
          <div className="container">
            <div className="service-section-heading">
              <p className="eyebrow">{content.approach.eyebrow}</p>
              <h2>{content.approach.title}</h2>
              <p>{content.approach.copy}</p>
            </div>
            <div className="service-approach-grid">
              {content.approach.items.map((item, index) => (
                <article className="service-approach-card" key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="service-results-section">
          <div className="container">
            <div className="service-section-heading">
              <p className="eyebrow">{content.results.eyebrow}</p>
              <h2>{content.results.title}</h2>
            </div>
            <div className="service-results-grid">
              {content.results.items.map((item) => (
                <article className="service-result" key={item.value}>
                  <b>{item.value}</b>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-process-section">
          <div className="container">
            <div className="service-section-heading">
              <p className="eyebrow">{content.process.eyebrow}</p>
              <h2>{content.process.title}</h2>
              <p>{content.process.copy}</p>
            </div>
            <div className="service-process-grid">
              {content.process.steps.map((step, index) => (
                <article className="service-process-step" key={step.title}>
                  <span>{content.process.stagePrefix || "Phase"} {String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {content.includes && (
          <section className="section section-soft service-includes-section">
            <div className="container">
              <div className="service-section-heading">
                <p className="eyebrow">{content.includes.eyebrow}</p>
                <h2>{content.includes.title}</h2>
                <p>{content.includes.copy}</p>
              </div>
              <div className="service-includes-grid">
                {content.includes.items.map((item) => (
                  <article key={item.title}>
                    <span aria-hidden="true">✓</span>
                    <div><h3>{item.title}</h3><p>{item.copy}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section service-faq-section">
          <div className="container service-faq-layout">
            <div className="service-section-heading">
              <p className="eyebrow">FAQ</p>
              <h2>{content.faq.title}</h2>
              <p>{content.faq.copy}</p>
            </div>
            <div className="faq-list">
              {content.faq.items.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span>+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <CtaBanner {...content.cta} />
      </main>
    </>
  );
}
