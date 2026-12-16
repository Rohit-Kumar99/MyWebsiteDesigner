import { useEffect, useRef, useState } from "react";
import { stats } from "../data.js";

export function AnimatedValue({ value, suffix = "" }) {
  const [display, setDisplay] = useState("0");
  const elementRef = useRef(null);
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    const number = Number.parseFloat(value.replace(/[^\d.]/g, ""));
    const prefix = value.match(/^\D+/)?.[0] || "";
    const endSuffix = value.match(/\D+$/)?.[0] || "";
    const finish = () => setDisplay(`${value}${suffix}`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return undefined;
    }
    let frame = 0;
    let start = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const animate = (time) => {
          if (start === null) start = time;
          const progress = Math.min((time - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = number * eased;
          const formatted = Number.isInteger(number)
            ? Math.round(current).toLocaleString("en-US")
            : current.toFixed(1);
          setDisplay(`${prefix}${formatted}${endSuffix}${suffix}`);
          if (progress < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);
  const parts = display.match(/^(\D*)([\d,.]+)(.*)$/);
  return (
    <strong ref={elementRef}>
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
          <AnimatedValue value={stat.value} suffix={stat.suffix} />
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
