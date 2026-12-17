import { useEffect } from "react";
import { parseHash, press, release, useGame, type Dir } from "./store";

const KEYS: Record<string, Dir> = {
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
};

/** Arrow keys / WASD to walk, Enter / Space to interact, Esc to close. */
export function useKeyboard() {
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const g = useGame.getState();
      if (e.metaKey || e.ctrlKey || e.altKey || g.route.mode !== "world") return;
      if (e.code === "Escape") return g.close();
      if (g.openPanel) return; // panel open: keys scroll / operate the panel
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const d = KEYS[e.code];
      if (d) {
        e.preventDefault();
        if (!e.repeat) press(d);
      } else if (e.code === "Enter" || e.code === "Space") {
        if (tag === "BUTTON" || tag === "A") return; // let focused controls handle it
        e.preventDefault();
        g.interact();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const d = KEYS[e.code];
      if (d) release(d);
    };
    const onBlur = () => release();
    const onHash = () => useGame.getState().setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);
}
