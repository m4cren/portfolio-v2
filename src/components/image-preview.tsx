"use client";

import { useId, useRef } from "react";
import type { AssetKey } from "@/data/assets";
import AssetImage from "@/components/asset-image";

export default function ImagePreview({ asset, title, alt }: { asset: AssetKey; title: string; alt: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  return (
    <>
      <button className="doc-media" type="button" data-image-title={title} aria-label={`Enlarge ${title}`} aria-haspopup="dialog" onClick={() => ref.current?.showModal()}><AssetImage asset={asset} alt={alt} /></button>
      <dialog ref={ref} className="asset-viewer" aria-labelledby={heading} onClick={event => { if (event.target === event.currentTarget) ref.current?.close(); }}>
        <div className="asset-bar"><strong id={heading}>{title}</strong><button type="button" onClick={() => ref.current?.close()}>Close ×</button></div>
        <AssetImage asset={asset} alt={alt} />
      </dialog>
    </>
  );
}
