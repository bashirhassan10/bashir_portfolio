import Link from "next/link";
import { profile, services } from "@/lib/portfolio";
import { ProjectGrid } from "@/components/project-grid";
import { ActivitySection } from "@/components/activity-section";
import { ContactSection } from "@/components/contact-section";

const name = profile.name;
const role = "Full Stack Software Developer";

export default function Home() {
  return (
    <main id="main-content" className="motion-home">
      <section id="top" className="hero container">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="status-dot" /> GO · PYTHON · APPLIED AI
          </p>
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1><span className="gradient-name">{name}.</span></h1>
          <p className="hero-role">{role}</p>
          <p className="hero-description">
            I&apos;m a backend-focused software engineer building web applications,
            reliable APIs, and AI workflows. From the first database table to the
            interface people use, I connect the pieces and ship the product.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              Explore my work <span>↘</span>
            </a>
            <a className="text-link" href="#contact">
              Discuss a project <span>↗</span>
            </a>
          </div>
          <div className="hero-specialisms" aria-label="Core technologies">
            <span>Go</span>
            <span>Python</span>
            <span>Next.js</span>
            <span>PostgreSQL</span>
            <span>AI agents</span>
          </div>
          <div className="hero-footnote">
            <span className="small-line" /> Based in Nigeria. Building for
            people everywhere.
          </div>
        </div>
        <a className="hero-scroll" href="#work">
          Discover my work <span aria-hidden="true">↓</span>
        </a>
      </section>
      <nav className="container proof-strip" aria-label="Explore my engineering work">
        <Link href="/work/football-team-network"><span>PRODUCT ENGINEERING</span><strong>Football, organized.</strong><small>Football Team Network · Go &amp; PostgreSQL ↗</small></Link>
        <Link href="/work/ASCII-ART--updating"><span>AI &amp; AUTOMATION</span><strong>Workflows with boundaries.</strong><small>ASCII Art Updating · Python &amp; LangGraph ↗</small></Link>
        <a href="#services"><span>FROM BUILD TO DELIVERY</span><strong>A clear next step.</strong><small>APIs, integrations & product development ↗</small></a>
      </nav>
      <div className="expertise-strip">
        <div className="container">
          <span>FROM INTERFACE TO INFRASTRUCTURE</span>
          <p>
            Go <i>✳</i> Python <i>✳</i> React & Next.js <i>✳</i> PostgreSQL{" "}
            <i>✳</i> AI & LLMs
          </p>
        </div>
      </div>
      <section id="work" className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Real problems.
              <br />
              <em>Considered solutions.</em>
            </h2>
          </div>
        </div>
        <ProjectGrid />
      </section>
      <section id="about" className="about-section">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">02 / THE ENGINEER BEHIND THE WORK</p>
            <h2>
              Curiosity started it.
              <br />
              <em>Care keeps it going.</em>
            </h2>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <div className="portrait-art" role="img" aria-label="Bashir Hassan monogram">
                <span aria-hidden="true">BH</span>
                <small>SOFTWARE · PRODUCT · SYSTEMS</small>
              </div>
              <div className="portrait-caption">
                <span>Bashir Hassan</span>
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
                I like problems where a real person is waiting on the other end
                of what I ship.
              </p>
            </div>
          </div>
          <div className="about-copy">
            <p className="lead">
              Before software, I taught Mathematics and Physics. That experience
              still shapes how I build: understand the problem, make the
              difficult parts clear, and help people move forward.
            </p>
            <p>
              Backend and command-line software developer with a National Diploma in
              Computer Science and hands-on experience building applications in Go
              (Golang) and Python, alongside working knowledge of TypeScript and
              Git. Experienced in developing CLI tools, data structures and algorithms
              solutions, interactive applications, and live web systems, with a
              disciplined focus on clean structure, testing, and practical
              problem-solving.
            </p>
            <div className="skill-groups">
              <div>
                <h3>Languages</h3>
                <p>Go (Golang) · Python · TypeScript</p>
              </div>
              <div>
                <h3>Backend & Web</h3>
                <p>Back-End Web Development · Command-Line Interface (CLI) Tools</p>
              </div>
              <div>
                <h3>Core Concepts</h3>
                <p>Data Structures & Algorithms (DSA) · Problem Solving · Modular Code Design</p>
              </div>
              <div>
                <h3>Tools & Workflow</h3>
                <p>Git · GitHub · Linux / Bash Terminal · VS Code</p>
              </div>
            </div>
            <a className="text-link" href="https://www.linkedin.com/in/bashir-hassan-2246a7454">
              More about my journey <span>↗</span>
            </a>
          </div>
        </div>
      </section>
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
              <a
                href="#contact"
                aria-label={`Discuss ${s.title.toLowerCase()}`}
              >
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>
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
      <section className="section container">
        <ActivitySection />
      </section>
      <ContactSection />
    </main>
  );
}
