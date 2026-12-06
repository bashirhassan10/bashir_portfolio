import { projects, profile } from "@/lib/portfolio";
import { ProjectGrid } from "./project-grid";

export function WorkSection() {
  return (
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
  );
}