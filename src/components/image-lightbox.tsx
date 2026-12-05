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
  const touchStart = useRef<{ x: number; y: number } | null>(null);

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
        onTouchEnd={event => {
          const start = touchStart.current;
          const end = event.changedTouches[0];
          touchStart.current = null;
          if (start && end && end.clientY - start.y > 100 && Math.abs(end.clientX - start.x) < 80) dialogRef.current?.close();
        }}
        onTouchStart={event => {
          const touch = event.touches[0];
          if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        ref={dialogRef}
      >
        <div className="asset-bar">
          <strong id={headingId}>{title}</strong>
          <button aria-label={`Close ${title} preview`} onClick={() => dialogRef.current?.close()} type="button"><span>Close</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        <Image alt={alt} height={height} src={src} unoptimized width={width} />
      </dialog>
    </>
  );
}
