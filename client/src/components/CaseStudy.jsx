import { useEffect } from "react";
import { Arrow, ButtonLink } from "./ButtonLink.jsx";
import { projectImages, projectImageUrl } from "../assets/images/projectImages.js";

export function CaseArt({ item, index, imageSizes = "100vw" }) {
  const image = projectImages[item.client];

  return (
    <div className={`case-art tone-${item.tone}`} aria-hidden="true">
      {image && (
        <img
          className="case-art-image"
          src={projectImageUrl(image.id, 960)}
          srcSet={[480, 800, 1280]
            .map((width) => `${projectImageUrl(image.id, width)} ${width}w`)
            .join(", ")}
          sizes={imageSizes}
          alt=""
          width="1280"
          height="720"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
        />
      )}
      <span className="case-art-label">
        {item.industry} / {String(index + 1).padStart(2, "0")}
      </span>
      <div className="case-art-pill">
        DESIGNED TO GROW <b aria-hidden="true">&#8599;</b>
      </div>
    </div>
  );
}

export function CaseCard({
  item,
  index,
  onOpen,
  featured = false,
  imageSizes = "100vw",
}) {
  return (
    <article className={`case-card${featured ? " case-card-featured" : ""}`}>
      <button
        className="case-image-button"
        onClick={() => onOpen(item)}
        aria-label={`Open ${item.client} results`}
      >
        <CaseArt item={item} index={index} imageSizes={imageSizes} />
      </button>
      <div className="case-info">
        <div className="case-meta">
          <span>{item.industry}</span>
          <span>{item.city}</span>
        </div>
        <h3>{item.client}</h3>
        <div className="case-metrics">
          {item.metrics.map(([value, label]) => (
            <div key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <button className="text-link" onClick={() => onOpen(item)}>
          Explore the results <Arrow />
        </button>
      </div>
    </article>
  );
}

export function CaseDialog({ item, close }) {
  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <section
        className="case-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <button
          className="icon-button dialog-close"
          onClick={close}
          aria-label="Close case study"
        >
          &times;
        </button>
        <p className="eyebrow">
          {item.industry} / {item.city}
        </p>
        <h2 id="dialog-title">{item.client}</h2>
        <p className="dialog-description">
          A focused digital experience built to help this local business connect
          with more customers and make each visit count.
        </p>
        <div className="dialog-metrics">
          {item.metrics.map(([value, label]) => (
            <div key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <ButtonLink to="/contact">Build something like this</ButtonLink>
      </section>
    </div>
  );
}
