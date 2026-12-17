import { useState } from "react";
import { hasAsset } from "../assets";

/** Image that never shows a broken icon: missing files render a soft placeholder block instead. */
export function SafeImg({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !hasAsset(src)) {
    return (
      <div className="img-ph" role="img" aria-label={`${alt} (image coming soon)`}>
        <span>{alt}</span>
      </div>
    );
  }
  return <img className="img" src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}
