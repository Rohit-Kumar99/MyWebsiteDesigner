import { Link } from "react-router-dom";
import { LineIcon } from "./LineIcon.jsx";

export const Arrow = () => <LineIcon name="arrowUpRight" size={18} className="arrow" />;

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
