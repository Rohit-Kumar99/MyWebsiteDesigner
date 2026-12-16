import { Link } from "react-router-dom";
import { industries, services } from "../data.js";

export function Footer() {
  const industryLinks = industries.flatMap((group) => group.items).slice(0, 8).map((item) =>
    typeof item === "string" ? { name: item, path: "/our-work" } : item,
  );
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 32" focusable="false">
                <path d="M1 10h38" />
                <circle className="brand-window-dot" cx="6" cy="5" r="1.7" />
                <circle className="brand-window-dot" cx="12" cy="5" r="1.7" />
                <path className="brand-pointer" d="M19 14v13l3.7-3.2 2.3 4.4 2.4-1.2-2.3-4.4 5.1-.3z" />
              </svg>
            </span>
            <span>
              MyWebsiteDesigner<span className="brand-us">.US</span>
            </span>
          </Link>
          <p>
            World-class web design for U.S. small businesses. Results
            guaranteed.
          </p>
          <a href="mailto:info@mywebsitedesigner.us">
            info@mywebsitedesigner.us
          </a>
          <span>Serving all 50 states</span>
        </div>
        <div>
          <h3>Services</h3>
          {services.map((s) => (
            <Link key={s.name} to={s.path}>
              {s.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/our-work">Our work</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/ai-readiness">AI assessment</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Industries</h3>
          {industryLinks.map((item) => (
            <Link key={item.name} to={item.path || "/our-work"}>
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} MyWebsiteDesigner.US · U.S.-based team
        </span>
        <span>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </span>
        <span>Built for the next chapter.</span>
      </div>
    </footer>
  );
}
