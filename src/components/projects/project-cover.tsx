import Image from "next/image";
import type { ProjectDetail } from "@/data/projects";

interface ProjectCoverProps {
  project: ProjectDetail;
  priority?: boolean;
  sizes?: string;
}

export default function ProjectCover({ project, priority = false, sizes = "(max-width: 700px) calc(100vw - 32px), 50vw" }: ProjectCoverProps) {
  if (!project.cover) {
    return (
      <div className="project-mark" aria-hidden="true">
        <span>{project.title}</span>
        <small>{project.category}</small>
      </div>
    );
  }

  const imageSrc = project.cover.revision ? `${project.cover.src}?v=${project.cover.revision}` : project.cover.src;

  return (
    <div className={`project-cover project-cover--${project.slug}`}>
      <Image
        className="project-cover-image"
        src={imageSrc}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        priority={priority}
      />
    </div>
  );
}
