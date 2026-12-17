import { useState, type PointerEvent } from "react";
import { Button3D } from "./Button3D";
import { press, release, useGame, type Dir } from "../store";
import { placeById } from "../places";

const buzz = () => navigator.vibrate?.(8);

const ARROWS: { dir: Dir; label: string; glyph: string; area: string }[] = [
  { dir: "up", label: "Move up", glyph: "▲", area: "1 / 2" },
  { dir: "left", label: "Move left", glyph: "◀", area: "2 / 1" },
  { dir: "right", label: "Move right", glyph: "▶", area: "2 / 3" },
  { dir: "down", label: "Move down", glyph: "▼", area: "3 / 2" },
];

/** On-screen D-pad (press-and-hold to keep walking) + A/Enter action button. Touch devices only. */
export function DPad() {
  const [held, setHeld] = useState<Dir | null>(null);
  const active = useGame((s) => s.activePlace);
  const interact = useGame((s) => s.interact);
  const place = active ? placeById[active] : null;

  const down = (d: Dir) => (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    press(d);
    setHeld(d);
    buzz();
  };
  const up = (d: Dir) => () => {
    release(d);
    setHeld((h) => (h === d ? null : h));
  };

  return (
    <>
      <div className="pad dpad" role="group" aria-label="Movement controls">
        {ARROWS.map(({ dir, label, glyph, area }) => (
          <Button3D
            key={dir}
            shape="rect"
            variant="light"
            aria-label={label}
            pressed={held === dir}
            style={{ gridArea: area }}
            onPointerDown={down(dir)}
            onPointerUp={up(dir)}
            onPointerCancel={up(dir)}
            onLostPointerCapture={up(dir)}
            onContextMenu={(e) => e.preventDefault()}
          >
            {glyph}
          </Button3D>
        ))}
      </div>
      <div className="pad action">
        <Button3D
          accent={place?.accent}
          base={place?.base}
          disabled={!place}
          aria-label={place ? `Enter ${place.name}` : "Action (stand on a place to enter)"}
          onClick={() => {
            buzz();
            interact();
          }}
        >
          A
        </Button3D>
      </div>
    </>
  );
}
