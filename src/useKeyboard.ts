import { useEffect } from "react";
import { parseHash, press, release, useGame, type Dir } from "./store";

const KEYS: Record<string, Dir> = {
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
};

/** Arrow keys / WASD to walk, Enter / Space to interact, M for the map, Esc to close. */
export function useKeyboard() {
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const g = useGame.getState();
      if (e.metaKey || e.ctrlKey || e.altKey || g.phase === "loading") return;
      const tag = (e.target as HTMLElement)?.tagName;
      const onControl = tag === "BUTTON" || tag === "A";
      const act = e.code === "Enter" || e.code === "Space";
      if (g.phase === "intro") {
        if (act) {
          e.preventDefault();
          g.enter();
        }
        return;
      }
      if (g.phase === "avatar") return; // the builder is a normal form
      if (e.code === "Escape") return g.close();
      if (g.badgeOpen) return;
      if (g.aha !== null && act && !onControl) return g.close();
      if (g.openPanel) return; // panel open: keys scroll / operate the panel
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "KeyM") return g.setMap(!g.mapOpen);
      if (g.mapOpen) return;
      const d = KEYS[e.code];
      if (d) {
        e.preventDefault();
        if (!e.repeat) press(d);
      } else if (act && !onControl) {
        e.preventDefault();
        g.interact();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const d = KEYS[e.code];
      if (d) release(d);
    };
    const onBlur = () => release();
    const onHash = () => {
      const d = parseHash();
      const g = useGame.getState();
      if (d && g.phase !== "loading" && (g.openPanel !== d.place || g.caseSlug !== d.slug)) g.jump(d.place, d.slug);
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);
}
