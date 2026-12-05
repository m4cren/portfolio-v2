import Image from "next/image";
import Link from "next/link";
import ProjectCover from "@/components/projects/project-cover";
import ProjectGallery from "@/components/projects/project-gallery";
import type { ProjectDetail } from "@/data/projects";

export default function DetailPage({ project }: { project: ProjectDetail }) {
  return (
    <main className="wrap detail-page">
      <section className="detail-hero">
        <Link className="textlink" href="/#work">← Back to selected work</Link>
        <div className="label">{project.category}</div>
        <h1>{project.title}<span>.</span></h1>
        <p className="intro">{project.description}</p>
        <div className="detail-meta">
          <div><div className="label">{project.scopeLabel ?? "Role / scope"}</div><strong>{project.scope}</strong></div>
          {project.timeline && <div><div className="label">Timeline</div><strong>{project.timeline}</strong></div>}
        </div>
        {project.links.length > 0 && <div className="actions">{project.links.map(link => <a key={link.url} className="btn secondary" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>}
      </section>
      <section className="project-showcase" aria-label={`${project.title} cover`}>
        {project.cover ? (
          <ProjectCover project={project} priority sizes="(max-width: 1200px) calc(100vw - 32px), 1180px" />
        ) : project.gallery?.[0] ? (
          <div className="project-detail-lead">
            <Image
              alt={project.gallery[0].alt}
              height={project.gallery[0].height}
              priority
              sizes="(max-width: 1200px) calc(100vw - 32px), 1180px"
              src={project.gallery[0].src}
              width={project.gallery[0].width}
            />
          </div>
        ) : (
          <ProjectCover project={project} priority sizes="(max-width: 1200px) calc(100vw - 32px), 1180px" />
        )}
      </section>
      <section className="section detail-body">
        <div><div className="label">{project.sectionLabel}</div><h2>{project.sectionHeading}</h2></div>
        <div>{project.overview && <p className="detail-overview">{project.overview}</p>}<ul className="detail-list">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>{project.note && <p className="detail-note">{project.note}</p>}</div>
      </section>
      {project.gallery && (
        <ProjectGallery
          description={project.galleryPresentation?.description}
          heading={project.galleryPresentation?.heading}
          images={project.gallery}
          label={project.galleryPresentation?.label}
          projectTitle={project.title}
        />
      )}
      <section className="section">
        <div className="sectionhead"><div><div className="label">Technical toolkit</div><h2>Technologies.</h2></div></div>
        <div className="tags detail-tags">{project.technologies.map(technology => <span className="tag" key={technology}>{technology}</span>)}</div>
      </section>
      <section className="section contact"><div><h2>Explore more work.</h2><p>Engineering, software and independent projects.</p></div><Link className="btn secondary" href="/projects">All projects ↗</Link></section>
    </main>
  );
}
