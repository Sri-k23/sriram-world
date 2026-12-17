import { useState } from "react";
import { Button3D } from "./Button3D";

const KEY = "sw.hintDismissed";
const read = () => {
  try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
};

/** Dismissible keyboard hint for desktop (hidden on touch devices via CSS). */
export function KeyHint() {
  const [hidden, setHidden] = useState(read);
  if (hidden) return null;
  const close = () => {
    try { localStorage.setItem(KEY, "1"); } catch { /* private mode */ }
    setHidden(true);
  };
  return (
    <aside className="hint" aria-label="How to play">
      <span className="caps">How to play</span>
      <p>
        Walk with <kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd> or <kbd>WASD</kbd>. Click a place to walk there.
        Press <kbd>Enter</kbd> to open it, <kbd>M</kbd> for the map, <kbd>Esc</kbd> to close.
      </p>
      <Button3D onClick={close}>Got it</Button3D>
    </aside>
  );
}
