export function ProcessSection() {
  return (
    <section className="process-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / THE WAY I WORK</p>
            <h2>
              Clear thinking.
              <br />
              <em>Visible progress.</em>
            </h2>
          </div>
        </div>
        <div className="process-grid">
          {[
            [
              "01",
              "Understand",
              "Start with the people, the problem and the existing system. Agree on a useful, achievable outcome.",
            ],
            [
              "02",
              "Build",
              "Work in focused increments, with readable code and progress you can review along the way.",
            ],
            [
              "03",
              "Verify",
              "Check the important user journeys, edge cases and deployment requirements before calling it done.",
            ],
            [
              "04",
              "Hand over",
              "Deliver the source, explain the decisions and document what you need to run and improve the product.",
            ],
          ].map(([n, title, body]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}