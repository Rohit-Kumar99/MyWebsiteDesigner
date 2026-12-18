import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { services } from "../data.js";
import { Arrow } from "./ButtonLink.jsx";

export function ContactForm() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    service: query.get("service") || "",
    budget: query.get("budget") || "",
    message: "",
    website: "",
  });
  useEffect(
    () =>
      setFields((current) => ({
        ...current,
        service: query.get("service") || current.service,
        budget: query.get("budget") || current.budget,
      })),
    [location.search],
  );
  const change = (event) =>
    setFields((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  async function submit(event) {
    event.preventDefault();
    setStatus({ state: "sending", text: "Sending your note…" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const payload = await response.json();
      if (!response.ok)
        throw new Error(payload.message || "We could not send that just now.");
      setStatus({ state: "success", text: payload.message });
      setFields({
        name: "",
        email: "",
        phone: "",
        business: "",
        service: "",
        budget: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setStatus({
        state: "error",
        text: error.message || "Please try again or email us directly.",
      });
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            name="website"
            tabIndex="-1"
            autoComplete="off"
            value={fields.website}
            onChange={change}
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            value={fields.name}
            onChange={change}
            placeholder="Jane Smith"
          />
        </label>
        <label>
          Work email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={change}
            placeholder="jane@company.com"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Business name
          <input
            name="business"
            autoComplete="organization"
            value={fields.business}
            onChange={change}
            placeholder="Your company"
          />
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={change}
            placeholder="(555) 123-4567"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          What can we help with?
          <select name="service" value={fields.service} onChange={change}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Approximate budget
          <select name="budget" value={fields.budget} onChange={change}>
            <option value="">Choose a range</option>
            {fields.budget &&
              ![
                "Under $2,000",
                "$2,000–$5,000",
                "$5,000–$10,000",
                "$10,000+",
                "Monthly services",
                "Not sure yet",
              ].includes(fields.budget) && (
                <option value={fields.budget}>{fields.budget} plan</option>
              )}
            <option>Under $2,000</option>
            <option>$2,000–$5,000</option>
            <option>$5,000–$10,000</option>
            <option>$10,000+</option>
            <option>Monthly services</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label>
        Tell us a little about your project
        <textarea
          name="message"
          required
          minLength="10"
          rows="4"
          value={fields.message}
          onChange={change}
          placeholder="What are you hoping to build or improve?"
        />
      </label>
      <div className="form-footer">
        <button
          className="button"
          type="submit"
          disabled={status.state === "sending"}
        >
          {status.state === "sending" ? "Sending…" : "Send inquiry"}
          <Arrow />
        </button>
        <span>We usually reply within one business day.</span>
      </div>
      {status.text && (
        <p className={`form-status ${status.state}`} role="status">
          {status.text}
          {status.state === "error" && (
            <>
              {" "}
              <a href="mailto:info@mywebsitedesigner.us">Email us instead</a>
            </>
          )}
        </p>
      )}
    </form>
  );
}

export function ContactSection({ compact = false, className = "" }) {
  const sectionClassName = [
    "contact-section",
    compact && "contact-compact",
    className,
  ].filter(Boolean).join(" ");

  return (
    <section
      className={sectionClassName}
      id="contact"
    >
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Start a project</p>
          <h2>Let’s make your next move a good one.</h2>
          <p>
            Tell us what your business needs. We’ll reply with thoughtful
            questions and a practical next step.
          </p>
          <div className="contact-details">
            <a href="mailto:info@mywebsitedesigner.us">
              info@mywebsitedesigner.us <Arrow />
            </a>
            <span>Serving businesses across all 50 states</span>
            <span>U.S.-based team · Weekday business hours</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
