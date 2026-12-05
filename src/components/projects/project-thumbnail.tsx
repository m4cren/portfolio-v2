"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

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
  priority?: boolean;
  sizes?: string;
  animated?: boolean;
  tilted?: boolean;
}

export default function ProjectThumbnail({ images, caption, className, priority = false, animated = false, tilted = false, sizes = "(max-width: 700px) calc(100vw - 32px), 46vw" }: ProjectThumbnailProps) {
  const figureRef = useRef<HTMLElement>(null);
  // Reuse original assets to fill the diagonal wall, even for single-image projects.
  const dense = images.length === 1 || images.some(image => image.layerClassName?.startsWith("automatic-thumbnail-") || image.layerClassName?.startsWith("sauli-thumbnail-"));
  const collageImages = tilted && images.length > 0
    ? Array.from({ length: dense ? 15 : 8 }, (_, index) => images[(index + (dense ? Math.floor(index / 3) : 0)) % images.length])
    : images;

  const renderLayers = () => collageImages.map((image, index) => (
    <div className={["project-thumbnail-layer", tilted && `project-thumbnail-tile-${index + 1}`, image.layerClassName].filter(Boolean).join(" ")} key={`${index}-${image.src}`}>
      <Image
        alt={index >= images.length ? "" : image.alt}
        height={image.height}
        priority={index < images.length && priority}
        sizes={image.sizes ?? sizes}
        src={image.src}
        unoptimized
        width={image.width}
      />
    </div>
  ));

  useEffect(() => {
    if (!animated || !figureRef.current) return;
    const figure = figureRef.current;
    if (!("IntersectionObserver" in window)) {
      figure.dataset.tiltActive = "true";
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      figure.dataset.tiltActive = String(entry.isIntersecting);
    }, { rootMargin: "140px 0px", threshold: 0.05 });
    observer.observe(figure);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <figure className={["project-thumbnail", animated && "project-thumbnail--animated", tilted && "project-thumbnail--tilted", className].filter(Boolean).join(" ")} ref={figureRef}>
      <div className={tilted ? "project-thumbnail-stage project-thumbnail-stage--tilt" : "project-thumbnail-stage"}>
        {tilted ? (
          <div className="project-thumbnail-track">
            <div className="project-thumbnail-set" data-layout={dense ? "dense" : "wall"}>{renderLayers()}</div>
          </div>
        ) : renderLayers()}
      </div>
      {caption && <figcaption className="artnote">{caption}</figcaption>}
    </figure>
  );
}
