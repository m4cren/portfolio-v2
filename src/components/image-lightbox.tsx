"use client";

import Image from "next/image";
import { useId, useRef } from "react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
}

export default function ImageLightbox({ src, alt, title, width, height, className, sizes }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-label={`View ${title} at full resolution`}
        className={["interface-preview", className].filter(Boolean).join(" ")}
        onClick={() => dialogRef.current?.showModal()}
        type="button"
      >
        <Image alt={alt} height={height} sizes={sizes} src={src} unoptimized width={width} />
      </button>
      <dialog
        aria-labelledby={headingId}
        className="asset-viewer interface-viewer"
        onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
        ref={dialogRef}
      >
        <div className="asset-bar">
          <strong id={headingId}>{title}</strong>
          <button onClick={() => dialogRef.current?.close()} type="button">Close ×</button>
        </div>
        <Image alt={alt} height={height} src={src} unoptimized width={width} />
      </dialog>
    </>
  );
}
