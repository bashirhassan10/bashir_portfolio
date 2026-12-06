export function ServicesSection() {
  const services = [
    {
      number: "01",
      title: "Build your product",
      description:
        "Turn a clear idea into a working web application: user journeys, accounts, dashboards, APIs and the database behind them.",
      deliverables: "MVPs · Web applications · Internal tools",
    },
    {
      number: "02",
      title: "Connect your systems",
      description:
        "Bring payments, email, authentication and third-party data into a workflow that makes sense for your business.",
      deliverables: "REST APIs · Integrations · Backend engineering",
    },
    {
      number: "03",
      title: "Make AI useful",
      description:
        "Integrate language models and design bounded agent workflows around a real task, with clear outputs and human review where it matters.",
      deliverables: "LLM integration · Agent workflows · Automation",
    },
    {
      number: "04",
      title: "Get it ready to ship",
      description:
        "Investigate deployment failures, improve mobile interfaces, add meaningful checks and turn an unfinished application into a reviewable release.",
      deliverables: "Debugging · CI/CD · Product improvements",
    },
  ];

  return (
    <section id="services" className="section container">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 / HOW I CAN HELP</p>
          <h2>
            Your next step,
            <br />
            <em>built together.</em>
          </h2>
        </div>
      </div>
      <div className="services-list">
        {services.map((s) => (
          <article key={s.number}>
            <span className="service-number">{s.number}</span>
            <h3>{s.title}</h3>
            <div>
              <p>{s.description}</p>
              <small>{s.deliverables}</small>
            </div>
            <a href="#contact" aria-label={`Discuss ${s.title.toLowerCase()}`}>
              ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}