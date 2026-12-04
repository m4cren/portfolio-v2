import { assets, type AssetKey } from "@/data/assets";

export interface AssetImageProps {
  asset: AssetKey;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function AssetImage({ asset, alt, className, priority = false }: AssetImageProps) {
  const image = assets[asset];
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={image.src} alt={alt} className={className} width={image.width} height={image.height} decoding="async" loading={priority ? "eager" : "lazy"} />;
}
