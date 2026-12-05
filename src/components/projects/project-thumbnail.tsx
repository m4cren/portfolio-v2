import Image from "next/image";

export interface ProjectThumbnailImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  layerClassName?: string;
  sizes?: string;
}

interface ProjectThumbnailProps {
  images: readonly ProjectThumbnailImage[];
  caption?: string;
  className?: string;
}

export default function ProjectThumbnail({ images, caption, className }: ProjectThumbnailProps) {
  return (
    <figure className={["project-thumbnail", className].filter(Boolean).join(" ")}>
      <div className="project-thumbnail-stage">
        {images.map(image => (
          <div className={["project-thumbnail-layer", image.layerClassName].filter(Boolean).join(" ")} key={image.src}>
            <Image
              alt={image.alt}
              height={image.height}
              sizes={image.sizes}
              src={image.src}
              unoptimized
              width={image.width}
            />
          </div>
        ))}
      </div>
      {caption && <figcaption className="artnote">{caption}</figcaption>}
    </figure>
  );
}
