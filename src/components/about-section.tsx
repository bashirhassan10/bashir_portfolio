export function AboutSection({
  name,
  role,
  bio,
  location,
  email,
  linkedin,
  skills,
}: {
  name: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  linkedin: string;
  skills?: Array<{
    category: string;
    items: string[];
  }>;
}) {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">02 / THE ENGINEER BEHIND THE WORK</p>
          <h2>
            Curiosity started it.<br/><em>Care keeps it going.</em>
          </h2>
          <div className="hero-portrait">
            <div className="portrait-frame">
              {/* Image moved to page.tsx */}
              <div className="portrait-placeholder" alt={name}>
                <span>{name}</span>
                <span>THE PERSON BEHIND THE CODE ↗</span>
              </div>
            </div>
            <div className="portrait-stamp">
              <span>IDEA TO</span>
              <strong>impact.</strong>
              <span>ONE RELEASE AT A TIME</span>
            </div>
            <span className="portrait-index">SOFTWARE ENGINEER / NIGERIA</span>
          </div>

          <div className="about-note">
            <span>“</span>
            <p>
              I like problems where a real person is waiting on the other end of
              what I ship.
            </p>
          </div>
        </div>
        <div className="about-copy">
          <p className="lead">
            Before software, I taught Mathematics and Physics. That experience still
            shapes how I build: understand the problem, make the difficult parts
            clear, and help people move forward.
          </p>
          <p>
            Today, I'm a backend-focused software engineer working across Go,
            Python, databases, web interfaces and AI integrations. My work spans
            learning platforms, everyday finance, voice-driven inventory and
            multi-agent development workflows.
          </p>
          <p>
            I bring the same attention to a small interface detail as I do to the
            system behind it. A product needs to make sense to its users, protect
            their data, and stay understandable for the next person working on
            the code.
          </p>
          <div className="skill-groups">
            <div>
              <h3>Backend & data</h3>
              <p>
                Go · Python · SQL · REST APIs
                <br />
                PostgreSQL · Authentication
              </p>
            </div>
            <div>
              <h3>Interfaces & delivery</h3>
              <p>
                React · Next.js · TypeScript
                <br />
                GitHub · Docker · Render · Vercel
              </p>
            </div>
            <div>
              <h3>AI & automation</h3>
              <p>
                LLM integrations · LangGraph
                <br />
                Agent coordination · Prompt design
              </p>
            </div>
            <div>
              <h3>Engineering practice</h3>
              <p>
                Testing · CI/CD · Code review
                <br />
                Debugging · Clear documentation
              </p>
            </div>
          </div>
          <a
            href={linkedin}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            More about my journey <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}