import { clients } from "../../../data.js";

export function ClientResultsSection() {
  return (
    <section className="client-strip">
      <div className="container client-strip-inner">
        <span className="client-strip-label" id="client-results-label">
          REAL CLIENT RESULTS
        </span>
        <div className="client-results-marquee" aria-labelledby="client-results-label">
          <div className="client-results-track">
            {[false, true].map((isClone) => (
              <div
                className="client-results-group"
                key={isClone ? "duplicate" : "primary"}
                aria-hidden={isClone}
              >
                {clients.map((client) => (
                  <div className="client-result" key={client.name}>
                    <span>
                      {client.name}
                      <small>{client.place}</small>
                    </span>
                    <b>{client.result}</b>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="results-caption">Leads generated within 90 days of launch</p>
    </section>
  );
}
