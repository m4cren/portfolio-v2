import Link from "next/link";
import ProjectCover from "@/components/projects/project-cover";
import { projects } from "@/data/projects";

export default function ProjectList() {
  return (
    <main className="wrap detail-page" id="projectsPage">
      <section className="detail-hero">
        <Link className="textlink" href="/#work">← Back to portfolio</Link>
        <div className="label">Selected and additional work</div>
        <h1>Projects<span>.</span></h1>
        <p className="intro">Personal, academic and commissioned projects across software and engineering.</p>
      </section>
      <section className="section">
        <div className="workgrid">
          {projects.map(project => (
            <article className="workcard extra-work" key={project.slug}>
              <ProjectCover project={project} />
              <div className="label">{project.category}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Link className="textlink" href={`/projects/${project.slug}`}>View project ↗</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section contact">
        <div><h2>Featured engineering work.</h2><p>Explore my multidisciplinary Computer Engineering thesis.</p></div>
        <Link className="btn secondary" href="/sauli">Explore SAULI ↗</Link>
      </section>
    </main>
  );
}
