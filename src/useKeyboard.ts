import { useEffect } from "react";
import { press, release, useGame, type Dir } from "./store";

const KEYS: Record<string, Dir> = {
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
};

/** Arrow keys / WASD to walk, Enter / Space to interact, Esc to close. */
export function useKeyboard() {
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const d = KEYS[e.code];
      if (d) {
        e.preventDefault();
        if (!e.repeat) press(d);
      } else if (e.code === "Enter" || e.code === "Space") {
        if (tag === "BUTTON" || tag === "A") return; // let focused controls handle it
        e.preventDefault();
        useGame.getState().interact();
      } else if (e.code === "Escape") {
        useGame.getState().close();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const d = KEYS[e.code];
      if (d) release(d);
    };
    const onBlur = () => release();
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);
}
