import type { CSSProperties, ElementType } from "react";

/** A run of text, optionally in its own colour (e.g. the accent words of a headline). */
export type Part = string | { t: string; c: string; o?: string }; // c = fill, o = outline

/**
 * Chunky game-style pixel headline (Silkscreen, with a stepped outline and a 3D bottom edge from CSS).
 * Real text, so it stays readable, selectable and searchable.
 */
export function PixelText({ as: Tag = "h1", parts, className, id, style }: { as?: ElementType; parts: Part[]; className?: string; id?: string; style?: CSSProperties }) {
  return (
    <Tag className={`pixel ${className ?? ""}`} id={id} style={style}>
      {parts.map((p, i) => (typeof p === "string" ? <span key={i}>{p}</span> : <span key={i} style={{ color: p.c, ...(p.o && { "--line-c": p.o, "--depth-c": p.o }) } as CSSProperties}>{p.t}</span>))}
    </Tag>
  );
}
