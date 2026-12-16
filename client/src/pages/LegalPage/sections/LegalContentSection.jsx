import { privacySections, termsSections } from "../../../data.js";

export function LegalContentSection({ kind }) {
  const isPrivacy = kind === "privacy";
  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <section className="legal-section">
      <div className="container legal-copy">
        <p>{isPrivacy
          ? "This policy describes how MyWebsiteDesigner.US handles information when you visit the website or engage its services."
          : "These terms describe the relationship between MyWebsiteDesigner.US and clients who use its website or engage its services."}</p>
        {sections.map(([title, copy]) => <article key={title}><h2>{title}</h2><p>{copy}</p></article>)}
        <p>Questions? Contact <a href="mailto:info@mywebsitedesigner.us">info@mywebsitedesigner.us</a>.</p>
      </div>
    </section>
  );
}
