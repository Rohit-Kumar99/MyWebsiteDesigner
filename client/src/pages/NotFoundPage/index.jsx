import { ButtonLink } from "../../components/ButtonLink.jsx";
import { Footer } from "../../components/SiteFooter.jsx";
import { CtaBanner } from "../../components/CtaBanner.jsx";

export function NotFound() {
  return (
    <>
      <main>
        <section className="not-found">
          <div className="container">
            <p className="eyebrow">404 · Page not found</p>
            <h1>
              Looks like this page
              <br />
              <em>took a different turn.</em>
            </h1>
            <p>Let’s get you back to building something good.</p>
            <ButtonLink to="/">Back to the homepage</ButtonLink>
          </div>
        </section>
        <CtaBanner to="/" buttonLabel="Back to the homepage" title="Let’s get you back on track." copy="Head to the homepage to find the service or information you were looking for." />
      </main>
      <Footer />
    </>
  );
}
