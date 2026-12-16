import { Link } from "react-router-dom";

export const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    ↗
  </span>
);

export const ButtonLink = ({ to, children, secondary = false, className = "" }) => {
  const nodes = Array.isArray(children) ? children : [children];
  const hasArrow = nodes.some((node) => node?.type === Arrow);
  return (
    <Link
      className={`button ${secondary ? "button-line" : ""} ${className}`}
      to={to}
    >
      {children}
      {!secondary && !hasArrow && <Arrow />}
    </Link>
  );
};
