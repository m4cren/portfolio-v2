import ImageLightbox from "@/components/image-lightbox";
import type { ProjectMediaImage } from "@/data/projects";

interface ProjectGalleryProps {
  projectTitle: string;
  images: readonly ProjectMediaImage[];
  label?: string;
  heading?: string;
  description?: string;
}

export default function ProjectGallery({
  projectTitle,
  images,
  label = "Project interfaces",
  heading = "Interface showcase.",
  description = "Original project screens shown at their natural proportions. Select an image to view it at full resolution.",
}: ProjectGalleryProps) {
  return (
    <section className="section project-interface-gallery" aria-labelledby="project-interface-heading">
      <div className="sectionhead">
        <div>
          <div className="label">{label}</div>
          <h2 id="project-interface-heading">{heading}</h2>
        </div>
        <p>{description}</p>
      </div>
      <div className="project-interface-grid">
        {images.map(image => {
          const isPortrait = image.height > image.width * 1.15;

          return (
            <figure
              className={["project-interface-item", isPortrait && "project-interface-item--portrait"].filter(Boolean).join(" ")}
              key={image.src}
            >
              <ImageLightbox
                alt={image.alt}
                className="project-interface-preview"
                height={image.height}
                sizes={isPortrait ? "(max-width: 700px) 82vw, 34vw" : "(max-width: 700px) calc(100vw - 32px), 48vw"}
                src={image.src}
                title={`${projectTitle} — ${image.title}`}
                width={image.width}
              />
              <figcaption>{image.title}</figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
