import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/project-grid";
import { projects, profile } from "@/lib/portfolio";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) return { title: "Project not found" };

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | ${profile.name}`,
      description: project.description,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = await findProject(params);
  if (!project) notFound();

  const projectIndex = projects.findIndex(({ slug }) => slug === project.slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main id="main-content" className="case-study container">
      <Link className="text-link" href="/#work">← Back to selected work</Link>
      <header className="case-heading">
        <p className="eyebrow">{project.category} · {project.status}</p>
        <h1>{project.name}<span>{project.subtitle}</span></h1>
        <p className="lead">{project.description}</p>
        <p className="case-stack">{project.stack.join(" · ")}</p>
      </header>

      <ProjectVisual slug={project.slug} mark={project.mark} accent={project.accent} />

      <div className="case-details">
        <aside>
          <div>
            <span className="eyebrow">MY ROLE</span>
            <p>{project.role}</p>
          </div>
          <div>
            <span className="eyebrow">TECHNOLOGY</span>
            <p>{project.stack.join(" · ")}</p>
          </div>
          <a className="button button-dark" href={project.repo} target="_blank" rel="noreferrer">
            View source on GitHub <span aria-hidden="true">↗</span>
          </a>
        </aside>
        <div>
          <section>
            <p className="eyebrow">THE CHALLENGE</p>
            <h2>Problem</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <p className="eyebrow">HOW I APPROACHED IT</p>
            <h2>Approach</h2>
            <ul>
              {project.approach.map((step) => <li key={step}>{step}</li>)}
            </ul>
          </section>
          <section>
            <p className="eyebrow">WHAT IT DOES</p>
            <h2>Outcome</h2>
            <p>{project.outcome}</p>
            {project.next && (
              <div className="case-note">
                <strong>Next focus</strong>
                <p>{project.next}</p>
              </div>
            )}
          </section>
        </div>
      </div>

      <Link className="next-project" href={`/work/${nextProject.slug}`}>
        <span className="eyebrow">NEXT PROJECT</span>
        <span>{nextProject.name} <span aria-hidden="true">↗</span></span>
      </Link>
    </main>
  );
}
