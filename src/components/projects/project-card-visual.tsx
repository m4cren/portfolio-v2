import Link from "next/link";
import ProjectCover from "@/components/projects/project-cover";
import ProjectThumbnail from "@/components/projects/project-thumbnail";
import type { ProjectDetail } from "@/data/projects";

interface ProjectCardVisualProps {
  project: ProjectDetail;
  href: string;
  priority?: boolean;
  shuffle?: boolean;
}

export default function ProjectCardVisual({ project, href, priority = false, shuffle = false }: ProjectCardVisualProps) {
  const images = project.thumbnail?.images ?? (project.cover ? [{
    src: project.cover.revision ? `${project.cover.src}?v=${project.cover.revision}` : project.cover.src,
    alt: project.cover.alt,
    width: project.cover.width,
    height: project.cover.height,
    layerClassName: "project-thumbnail-cover-tile",
  }] : []);
  const tilted = shuffle && images.length > 0;
  const staticThumbnail = !tilted && project.thumbnail;
  const singleImage = !tilted && images.length === 1;

  return (
    <Link
      aria-label={`View ${project.title}`}
      className={[
        "project-card-visual",
        `project-card-visual--${project.thumbnail?.variant ?? project.slug}`,
        tilted && "project-card-visual--tilted",
        singleImage && "project-card-visual--single",
      ].filter(Boolean).join(" ")}
      href={href}
    >
      {tilted || staticThumbnail ? (
        <ProjectThumbnail
          className="project-card-thumbnail"
          images={tilted ? images : project.thumbnail!.images}
          animated={tilted}
          tilted={tilted}
          priority={priority}
        />
      ) : (
        <ProjectCover project={project} priority={priority} sizes="(max-width: 700px) calc(100vw - 64px), 46vw" />
      )}
    </Link>
  );
}
