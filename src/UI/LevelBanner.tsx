import type { CSSProperties, ReactNode } from "react";

type Props = { level: string; title: ReactNode; accent: string; base: string; className?: string; as?: "h2" | "h3" | "div" };

/** Brilliant-style level banner: white card, coloured border + thicker bottom edge, caps label over a bold title. */
export function LevelBanner({ level, title, accent, base, className = "", as: Title = "div" }: Props) {
  const vars = { "--accent": accent, "--accent-base": base } as CSSProperties;
  return (
    <div className={`banner ${className}`} style={vars}>
      <span className="caps">{level}</span>
      <Title className="banner-title">{title}</Title>
    </div>
  );
}
