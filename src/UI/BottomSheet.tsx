import type { CSSProperties, ReactNode } from "react";

type Props = { label: string; title: string; accent: string; base: string; children?: ReactNode; action: ReactNode };

/** Brilliant-style bottom sheet: white card that slides up, with a title and one big 3D CTA. */
export function BottomSheet({ label, title, accent, base, children, action }: Props) {
  const vars = { "--accent": accent, "--accent-base": base } as CSSProperties;
  return (
    <section className="sheet" style={vars} aria-label={title}>
      <span className="caps">{label}</span>
      <h2>{title}</h2>
      {children}
      <div className="sheet-cta">{action}</div>
    </section>
  );
}
