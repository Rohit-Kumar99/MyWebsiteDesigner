import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, services, industries } from "../data.js";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [openIndustryGroup, setOpenIndustryGroup] = useState(null);
  const [pinned, setPinned] = useState(false);
  const navShellRef = useRef(null);
  const location = useLocation();
  const isServicePage = location.pathname.startsWith("/services/");
  const isIndustryPage =
    location.pathname === "/industries" || location.pathname.startsWith("/industries/");
  const currentPath = location.pathname.replace(/\/$/, "");
  const activeIndustryGroup = industries.find((group) =>
    group.items.some((item) => typeof item === "object" && item.path === currentPath),
  )?.group;

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
    setOpenIndustryGroup(activeIndustryGroup || null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const updatePinnedState = () => {
      if (window.scrollY <= 0) {
        setPinned(false);
      } else if (navShellRef.current?.getBoundingClientRect().top <= 12) {
        setPinned(true);
      }
    };

    window.addEventListener("scroll", updatePinnedState, { passive: true });
    updatePinnedState();
    return () => window.removeEventListener("scroll", updatePinnedState);
  }, []);

  return (
    <header className={`site-header${pinned ? " is-pinned" : ""}`}>
      <div className="announcement-bar">
        <div className="announcement-inner">
          <span>The website your business deserves.</span>
          <Link className="announcement-cta" to="/contact">Start now</Link>
        </div>
      </div>
      <div className="nav-shell" ref={navShellRef}>
        <div className="nav-primary">
          <Link className="brand" to="/" aria-label="MyWebsiteDesigner.US home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 32" focusable="false">
                <path d="M1 10h38" />
                <circle className="brand-window-dot" cx="6" cy="5" r="1.7" />
                <circle className="brand-window-dot" cx="12" cy="5" r="1.7" />
                <path className="brand-pointer" d="M19 14v13l3.7-3.2 2.3 4.4 2.4-1.2-2.3-4.4 5.1-.3z" />
              </svg>
            </span>
            <span>MyWebsiteDesigner<span className="brand-us">.US</span></span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          >
            <span></span><span></span>
          </button>

          <nav
            className={mobileMenuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Main navigation"
          >
            {navLinks.filter((item) => item.to === "/").map((item) => (
              <NavLink key={item.label} to={item.to} end>{item.label}</NavLink>
            ))}

            <div
              className={`nav-services${isServicePage ? " is-active" : ""}${servicesOpen ? " is-open" : ""}`}
              onMouseEnter={() => setIndustriesOpen(false)}
            >
              <button
                className="nav-services-trigger"
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => {
                  setIndustriesOpen(false);
                  setServicesOpen((isOpen) => !isOpen);
                }}
              >
                Services <span aria-hidden="true">&#8964;</span>
              </button>
              <div className="nav-services-menu" aria-label="Service pages">
                {services.map((service) => (
                  <NavLink key={service.path} to={service.path}>
                    {service.name}
                  </NavLink>
                ))}
              </div>
            </div>

            <div
              className={`nav-services${isIndustryPage ? " is-active" : ""}${industriesOpen ? " is-open" : ""}`}
              onMouseEnter={() => setServicesOpen(false)}
            >
              <button
                className="nav-services-trigger"
                type="button"
                aria-expanded={industriesOpen}
                aria-haspopup="true"
                onClick={() => {
                  setServicesOpen(false);
                  setIndustriesOpen((isOpen) => !isOpen);
                }}
              >
                Industries <span aria-hidden="true">&#8964;</span>
              </button>
              <div className="nav-services-menu nav-industries-menu" aria-label="Industry categories">
                {industries.map((group) => {
                  const pages = group.items.filter((item) => typeof item === "object" && item.path);
                  const hasPages = pages.length > 0;
                  const isGroupOpen = openIndustryGroup === group.group;
                  const groupId = `industry-menu-${group.group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

                  return (
                    <div
                      className={`nav-industry-category${hasPages ? " has-pages" : ""}${isGroupOpen ? " is-open" : ""}`}
                      key={group.group}
                      onMouseEnter={() => setOpenIndustryGroup(hasPages ? group.group : null)}
                      onFocus={() => setOpenIndustryGroup(hasPages ? group.group : null)}
                    >
                      {hasPages ? (
                        <button
                          className="nav-industry-category-trigger"
                          type="button"
                          aria-expanded={isGroupOpen}
                          aria-controls={groupId}
                          onClick={() => setOpenIndustryGroup(isGroupOpen ? null : group.group)}
                        >
                          {group.group.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())}
                          <span aria-hidden="true">&#8250;</span>
                        </button>
                      ) : (
                        <span className="nav-industry-category-label">
                          {group.group.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())}
                        </span>
                      )}
                      {hasPages && (
                        <div className="nav-industry-submenu" id={groupId} aria-label={`${group.group} industries`}>
                          {pages.map((item) => (
                            <NavLink key={item.path} to={item.path}>{item.name}</NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Link
                  className="nav-all-industries-link"
                  to="/industries/"
                  onMouseEnter={() => setOpenIndustryGroup(null)}
                  onFocus={() => setOpenIndustryGroup(null)}
                >
                  View all industries <span aria-hidden="true">&#8594;</span>
                </Link>
              </div>
            </div>

            {navLinks.filter((item) => item.to !== "/").map((item) => (
              <NavLink key={item.label} to={item.to} end={item.to === "/"}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="nav-actions" aria-label="Contact options">
          <a className="nav-icon-link" href="mailto:info@mywebsitedesigner.us" aria-label="Email us" title="Email us">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5h17v13h-17z"/><path d="m4 6 8 7 8-7"/></svg>
          </a>
          <Link className="nav-icon-link" to="/about" aria-label="Meet our team" title="Meet our team">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 21v-1.8a7.5 7.5 0 0 1 15 0V21"/></svg>
          </Link>
          <Link className="nav-action-cta" to="/contact">Start now</Link>
        </div>
      </div>
    </header>
  );
}
