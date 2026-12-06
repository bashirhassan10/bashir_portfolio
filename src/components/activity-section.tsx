import { projects } from "@/lib/portfolio";

export function ActivitySection() {
  const ongoingProjects = ["ASCII-ART--updating", "ASCII-ART-recoding", "ASCII-Art"]
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
      <div className="activity">
        <div className="activity-heading">
          <span className="eyebrow">OPEN SOURCE &amp; ONGOING WORK</span>
          <a href="https://github.com/bashirhassan10" target="_blank" rel="noreferrer">
            Explore GitHub ↗
          </a>
        </div>
        <h3>Work in progress, in the open.</h3>
        <p>Explore the code and decisions behind a few current projects.</p>
        <div className="activity-list">
          {ongoingProjects.map((project) => (
            <a key={project.slug} href={project.repo} target="_blank" rel="noreferrer">
              <span>
                <strong>{project.name}</strong>
                <small>{project.subtitle}</small>
              </span>
              <span className="activity-date">{project.stack.slice(0, 3).join(" · ")}</span>
            </a>
          ))}
        </div>
      </div>
  );
}
