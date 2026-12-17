import type { ReactNode } from "react";
import { hasAsset } from "../assets";

/** Optional illustration from ASSETS.md: renders the PNG if it exists in public/, otherwise the fallback. */
export function Art({ src, alt = "", className, fallback = null }: { src: string; alt?: string; className?: string; fallback?: ReactNode }) {
  if (!hasAsset(src)) return <>{fallback}</>;
  return <img className={className} src={src} alt={alt} decoding="async" draggable={false} />;
}

export const art = {
  avatar: (i: number | "wave") => `/art/avatar/${i}.png`,
  place: (id: string) => `/art/places/${id}.png`,
  stamp: (id: string) => `/art/stamps/${id}.png`,
  personality: (i: number) => `/art/personality/${i}.png`,
  icon: (name: "spark" | "medal" | "compass") => `/art/icons/${name}.png`,
};
