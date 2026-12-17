import type { CSSProperties } from "react";
import { placeById, type PlaceId } from "../places";
import { Art, art } from "./Art";

/** A passport stamp for a place: the PNG from ASSETS.md if present, otherwise a CSS rubber stamp. */
export function Stamp({ id, className = "", slam = false }: { id: PlaceId; className?: string; slam?: boolean }) {
  const p = placeById[id];
  const style = { "--ink": p.accent, "--tilt": `${((p.tile[0] * 7 + p.tile[1] * 3) % 24) - 12}deg` } as CSSProperties;
  return (
    <span className={`stamp ${slam ? "slam" : ""} ${className}`} style={style} aria-hidden="true">
      <Art src={art.stamp(id)} fallback={<span className="stamp-css"><b>{p.section}</b><small>{p.level}</small></span>} />
    </span>
  );
}
