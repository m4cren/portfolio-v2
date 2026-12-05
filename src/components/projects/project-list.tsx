import Link from "next/link";
import ProjectCardVisual from "@/components/projects/project-card-visual";
import { blooPop, projects } from "@/data/projects";

const allProjects = [blooPop, ...projects];

function projectHref(slug: string) {
  return slug === "bloo-pop" ? "/experience/bloo-pop" : `/projects/${slug}`;
}

function projectCardClass(index: number) {
  if (index === 0) return "project-collection-card--lead";
  if (index === 1) return "project-collection-card--side";
  if (index <= 4) return "project-collection-card--third";
  return "project-collection-card--half";
}

export default function ProjectList() {
  return (
    <main className="wrap detail-page" id="projectsPage">
      <section className="detail-hero">
        <Link className="textlink" href="/#work">Back to portfolio</Link>
        <div className="label">Selected and additional work</div>
        <h1>Projects<span>.</span></h1>
        <p className="intro">Personal, academic and commissioned projects across software and engineering.</p>
      </section>
      <section className="section">
        <div className="workgrid project-collection-grid">
          {allProjects.map((project, index) => {
            const href = projectHref(project.slug);

            return (
              <article className={`workcard extra-work project-collection-card ${projectCardClass(index)}`} key={project.slug}>
                <ProjectCardVisual href={href} priority={index < 2} project={project} shuffle />
                <div className="project-collection-overlay">
                  <div className="label">{project.category}</div>
                  <h3>{project.title}</h3>
                  <Link className="project-collection-cta" href={href}>View Project</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section contact">
        <div><h2>Featured engineering work.</h2><p>Explore my multidisciplinary Computer Engineering thesis.</p></div>
        <Link className="btn secondary" href="/sauli">Explore SAULI</Link>
      </section>
    </main>
  );
}
