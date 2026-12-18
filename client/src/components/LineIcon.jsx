const iconPaths = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
  tool: "m14.7 6.3 3-3a5 5 0 0 0-6.4 6.4l-8 8a2.1 2.1 0 0 0 3 3l8-8a5 5 0 0 0 6.4-6.4l-3 3z",
  activity: "M3 12h4l3-8 4 16 3-8h4",
  car: "M5 17h14l1-6-2-5H6l-2 5zM7 17v3m10-3v3M4 11h16M7 14h.01M17 14h.01",
  sparkle: "m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  fitness: "M6 8v8m-3-6v4m18-4v4m-3-6v8M6 12h12",
  paw: "M8 11c-2 0-3-2-3-4s1-3 2-3 3 2 3 4-1 3-2 3m8 0c2 0 3-2 3-4s-1-3-2-3-3 2-3 4 1 3 2 3M5 15c-2 0-3-2-3-4m17 4c2 0 3-2 3-4M7 17c1-2 3-3 5-3s4 1 5 3l1 3H6z",
  scales: "M12 3v18m-6 0h12M5 6h14M7 6l-4 7h8zm10 0-4 7h8z",
  calculator: "M5 3h14v18H5zM8 7h8M8 12h2m4 0h2M8 16h2m4 0h2",
  cross: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  tooth: "M7 4c2-2 4 0 5 0s3-2 5 0c3 2 1 7 0 10-1 4-2 7-4 7s-2-6-3-6-2 6-3 6-3-3-4-7C2 11 4 6 7 4z",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z",
  people: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m2-13a4 4 0 1 0 8 0 4 4 0 0 0-8 0m10 1a4 4 0 0 0 0-8m4 20v-2a4 4 0 0 0-3-3.9",
  architecture: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-7h6v7M8 10h.01M16 10h.01",
  bag: "M5 8h14l1 13H4zM9 8a3 3 0 0 1 6 0",
  dining: "M4 3v7a3 3 0 0 0 6 0V3M7 3v18m10-18v18m0-18c4 3 4 7 0 9",
  hotel: "M3 20V5m0 11h18v4m0-8v8M3 11h6a4 4 0 0 1 4 4v1m0-4h4a4 4 0 0 1 4 4",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18",
  calendar: "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16",
  camera: "M3 8h4l2-3h6l2 3h4v12H3zM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
  monitor: "M3 4h18v13H3zM8 21h8m-4-4v4",
  factory: "M3 21V9l6 3V8l6 4V5h6v16zM7 17h2m3 0h2m3 0h2",
  truck: "M3 6h12v12H3zM15 10h4l3 4v4h-7zM7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4m12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  education: "M2 9 12 4l10 5-10 5zM6 11v5c4 3 8 3 12 0v-5m4-2v7",
  heart: "M20.8 8.6c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8z",
  chevronDown: "m6 9 6 6 6-6",
  chevronRight: "m9 18 6-6-6-6",
  arrowRight: "M5 12h14m-7-7 7 7-7 7",
  arrowLeft: "M19 12H5m7 7-7-7 7-7",
  arrowUpRight: "M7 17 17 7M7 7h10v10",
};

export function LineIcon({ name, size = 24, className = "" }) {
  return (
    <svg
      className={`line-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={iconPaths[name] || iconPaths.monitor} />
    </svg>
  );
}
