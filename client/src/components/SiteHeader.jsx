import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, services, industries } from "../data.js";
import { LineIcon } from "./LineIcon.jsx";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [openIndustryGroup, setOpenIndustryGroup] = useState(null);
  const [pinned, setPinned] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const menuToggleRef = useRef(null);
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
    if (document.activeElement?.closest("#main-navigation")) {
      requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
    setOpenIndustryGroup(activeIndustryGroup || null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen || window.innerWidth > 960) return undefined;

    const body = document.body;
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const previousScrollBehavior = root.style.scrollBehavior;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      Object.entries(previousBodyStyles).forEach(([property, value]) => {
        body.style[property] = value;
      });
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      setServicesOpen(false);
      setIndustriesOpen(false);
      requestAnimationFrame(() => menuToggleRef.current?.focus());
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth <= 960) return;
      setMobileMenuOpen(false);
      setServicesOpen(false);
      setIndustriesOpen(false);
    };

    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const updatePinnedState = () => {
      const scrollY = window.scrollY;
      if (scrollY <= 0) {
        setPinned(false);
        setHeaderHidden(false);
      } else {
        if (navShellRef.current?.getBoundingClientRect().top <= 12) {
          setPinned(true);
        }

        const scrollingDown = scrollY > previousScrollY;
        const headerHasFocus = navShellRef.current?.contains(document.activeElement);
        if (window.innerWidth > 960) {
          setHeaderHidden(false);
        } else if (mobileMenuOpen || headerHasFocus || !scrollingDown) {
          setHeaderHidden(false);
        } else if (scrollY > 80) {
          setHeaderHidden(true);
        }
      }
      previousScrollY = scrollY;
    };

    window.addEventListener("scroll", updatePinnedState, { passive: true });
    updatePinnedState();
    return () => window.removeEventListener("scroll", updatePinnedState);
  }, [mobileMenuOpen]);

  return (
    <header className={`site-header${pinned ? " is-pinned" : ""}${headerHidden ? " is-hidden" : ""}${mobileMenuOpen ? " has-mobile-menu" : ""}`}>
      {mobileMenuOpen && (
        <button
          className="nav-backdrop"
          type="button"
          aria-label="Close navigation menu"
          tabIndex={-1}
          onClick={() => {
            setMobileMenuOpen(false);
            setServicesOpen(false);
            setIndustriesOpen(false);
            menuToggleRef.current?.focus();
          }}
        />
      )}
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
            ref={menuToggleRef}
            className={`menu-toggle${mobileMenuOpen ? " is-open" : ""}`}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-controls="main-navigation"
            onClick={() => {
              const nextOpen = !mobileMenuOpen;
              setMobileMenuOpen(nextOpen);
              if (!nextOpen) {
                setServicesOpen(false);
                setIndustriesOpen(false);
              }
            }}
          >
            <span></span><span></span>
          </button>

          <nav
            id="main-navigation"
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
                Services <LineIcon name="chevronDown" size={14} className="nav-dropdown-icon" />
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
                Industries <LineIcon name="chevronDown" size={14} className="nav-dropdown-icon" />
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
                          <LineIcon name="chevronRight" size={16} className="nav-category-chevron" />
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
                  View all industries <LineIcon name="arrowRight" size={16} className="nav-all-industries-arrow" />
                </Link>
              </div>
            </div>

            {navLinks.filter((item) => item.to !== "/").map((item) => (
              <NavLink key={item.label} to={item.to} end={item.to === "/"}>
                {item.label}
              </NavLink>
            ))}
            <Link className="mobile-menu-contact" to="/contact">
              Contact us
            </Link>
          </nav>
        </div>

        <div className="nav-actions" aria-label="Contact options">
          <a className="nav-icon-link" href="mailto:info@mywebsitedesigner.us" aria-label="Email us" title="Email us">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 5.5h17v13h-17z"/><path d="m4 6 8 7 8-7"/></svg>
          </a>
          <Link className="nav-action-cta" to="/contact">Start now</Link>
        </div>
      </div>
    </header>
  );
}
