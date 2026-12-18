import { stats } from "../data.js";

function StatValue({ value, suffix = "" }) {
  const display = `${value}${suffix}`;
  const parts = display.match(/^(\D*)([\d,.]+)(.*)$/);
  return (
    <strong>
      {parts ? (
        <>
          {parts[1]}
          {parts[2]}
          {parts[3] && <span className="stat-accent">{parts[3]}</span>}
        </>
      ) : (
        display
      )}
    </strong>
  );
}

export function StatStrip() {
  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <StatValue value={stat.value} suffix={stat.suffix} />
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
