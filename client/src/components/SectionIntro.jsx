export function SectionIntro({
  eyebrow,
  title,
  copy,
  centered = false,
  light = false,
}) {
  return (
    <div
      className={`section-intro ${centered ? "centered" : ""} ${light ? "light" : ""}`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {copy && <p className="intro-copy">{copy}</p>}
    </div>
  );
}
