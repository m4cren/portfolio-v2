import Link from "next/link";
import ProjectCover from "@/components/projects/project-cover";
import ProjectThumbnail from "@/components/projects/project-thumbnail";
import type { ProjectDetail } from "@/data/projects";

interface ProjectCardVisualProps {
  project: ProjectDetail;
  href: string;
  priority?: boolean;
}

export default function ProjectCardVisual({ project, href, priority = false }: ProjectCardVisualProps) {
  return (
    <Link
      aria-label={`View ${project.title}`}
      className={[
        "project-card-visual",
        project.thumbnail && `project-card-visual--${project.thumbnail.variant}`,
      ].filter(Boolean).join(" ")}
      href={href}
    >
      {project.thumbnail ? (
        <ProjectThumbnail
          className="project-card-thumbnail"
          images={project.thumbnail.images}
        />
      ) : (
        <ProjectCover project={project} priority={priority} sizes="(max-width: 700px) calc(100vw - 64px), 46vw" />
      )}
    </Link>
  );
}
