import type { ButtonHTMLAttributes, CSSProperties } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  accent?: string;
  base?: string;
  variant?: "solid" | "light";
  shape?: "pill" | "rect";
  pressed?: boolean;
};

/** Brilliant-style chunky button: sits on a darker base and presses down onto it. */
export function Button3D({ accent, base, variant = "solid", shape = "pill", pressed, className = "", style, ...rest }: Props) {
  const vars = { ...(accent && { "--b-accent": accent }), ...(base && { "--b-base": base }), ...style } as CSSProperties;
  const cls = ["btn3d", variant === "light" && "light", shape === "rect" && "rect", className].filter(Boolean).join(" ");
  return <button type="button" className={cls} style={vars} data-pressed={pressed || undefined} {...rest} />;
}
