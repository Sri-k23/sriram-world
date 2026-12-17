import { useEffect, useRef, type CSSProperties, type ElementType } from "react";

/** A run of text, optionally in its own colour (e.g. the accent words of a headline). */
export type Part = string | { t: string; c: string };

const FONT = '"Times New Roman", Times, "Noto Serif", serif';
const TARGET = 30; // glyph size in "pixels": smaller = chunkier, larger = easier to read
const WEIGHT = 700; // bold keeps serif strokes at least a pixel thick

/**
 * Bitmap serif headline: draws the text at low resolution on a canvas, snaps the anti-aliasing to hard
 * pixels and scales it up with `image-rendering: pixelated`. Real text stays in the DOM for screen readers
 * and search; the canvas is decorative. Size comes from the element's CSS font-size; wraps to its width.
 */
export function PixelText({ as: Tag = "h1", parts, className, id, style }: { as?: ElementType; parts: Part[]; className?: string; id?: string; style?: CSSProperties }) {
  const host = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const plain = parts.map((p) => (typeof p === "string" ? p : p.t)).join("");
  const key = JSON.stringify(parts); // redraw only when the text or colours change

  useEffect(() => {
    const el = host.current!;
    const c = cv.current!;
    const draw = () => {
      const cs = getComputedStyle(el);
      const size = parseFloat(cs.fontSize);
      // whole-number pixel size so every "pixel" is the same width (fractional scaling looks smeared)
      const scale = Math.max(2, Math.round(size / TARGET));
      const LOW = Math.round(size / scale);
      const maxW = Math.max(40, el.clientWidth / scale);
      const g = c.getContext("2d", { willReadFrequently: true })!;
      g.font = `${WEIGHT} ${LOW}px ${FONT}`;
      (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = "0px";
      const align = cs.textAlign === "center" ? "center" : "left";

      // words with their colours, wrapped greedily to the container width
      const words: { w: string; c: string }[] = [];
      for (const p of parts) {
        const [t, col] = typeof p === "string" ? [p, cs.color] : [p.t, p.c];
        for (const w of t.split(/(\s+)/)) if (w) words.push({ w, c: col });
      }
      const lines: { w: string; c: string }[][] = [[]];
      let x = 0;
      for (const wd of words) {
        const ww = g.measureText(wd.w).width;
        const space = /^\s+$/.test(wd.w);
        if (!space && x + ww > maxW && lines[lines.length - 1].length) {
          lines.push([]);
          x = 0;
        }
        if (space && x === 0) continue;
        lines[lines.length - 1].push(wd);
        x += ww;
      }
      const lineH = Math.ceil(LOW * 1.02);
      const widths = lines.map((l) => l.reduce((s, wd) => s + g.measureText(wd.w).width, 0));
      const W = Math.ceil(align === "center" ? maxW : Math.min(maxW, Math.max(...widths) + 1));
      const H = lineH * lines.length + Math.ceil(LOW * 0.3);
      c.width = W;
      c.height = H;
      g.font = `${WEIGHT} ${LOW}px ${FONT}`;
      (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = "0px";
      g.textBaseline = "alphabetic";
      lines.forEach((l, i) => {
        let lx = align === "center" ? (W - widths[i]) / 2 : 0;
        for (const wd of l) {
          g.fillStyle = wd.c;
          g.fillText(wd.w, Math.round(lx), Math.round(lineH * (i + 0.82)));
          lx += g.measureText(wd.w).width;
        }
      });
      // snap soft edges to hard pixels
      const img = g.getImageData(0, 0, W, H);
      const d = img.data;
      for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 100 ? 255 : 0;
      g.putImageData(img, 0, 0);
      c.style.width = `${W * scale}px`;
      c.style.height = `${H * scale}px`;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    document.fonts?.ready.then(draw);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <Tag ref={host} className={`pixel ${className ?? ""}`} id={id} style={style}>
      <span className="sr-only">{plain}</span>
      <canvas ref={cv} aria-hidden="true" />
    </Tag>
  );
}
