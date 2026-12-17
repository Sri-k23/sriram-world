import { create } from "zustand";
import { placeAt, placeById, type PlaceId } from "./places";
import { findPath, isWalkable, type Tile } from "./World/grid";

export type Dir = "up" | "down" | "left" | "right";
const DELTA: Record<Dir, Tile> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export type Route = { mode: "world" | "portfolio"; section: string | null; slug: string | null };

/** Hash routing (BRIEF 12.5): "" = world; "#about", "#projects/<slug>"… = fast-path page. */
export function parseHash(h = location.hash): Route {
  const [section = "", slug = ""] = decodeURIComponent(h.replace(/^#\/?/, "")).split("/");
  return section ? { mode: "portfolio", section, slug: slug || null } : { mode: "world", section: null, slug: null };
}
export function goPortfolio(hash = "portfolio") {
  location.hash = hash;
}
export function goWorld() {
  history.pushState(null, "", location.pathname + location.search);
  useGame.getState().setRoute(parseHash(""));
}

type GameState = {
  route: Route;
  caseSlug: string | null;    // case study open inside the world's Projects panel
  setRoute: (r: Route) => void;
  openCase: (slug: string | null) => void;
  tile: Tile;                 // tile the avatar last arrived on
  activePlace: PlaceId | null; // place the avatar is standing on
  openPanel: PlaceId | null;
  arrive: (t: Tile) => void;
  interact: () => void;
  close: () => void;
};

export const useGame = create<GameState>((set, get) => ({
  route: parseHash(),
  caseSlug: null,
  setRoute: (route) => set({ route, openPanel: null, caseSlug: null }),
  openCase: (caseSlug) => set({ caseSlug }),
  tile: placeById.home.tile,
  activePlace: "home",
  openPanel: null,
  arrive: (t) => set({ tile: t, activePlace: placeAt(t[0], t[1])?.id ?? null }),
  interact: () => {
    const p = get().activePlace;
    if (p && !get().openPanel) set({ openPanel: p, caseSlug: null });
  },
  close: () => (get().caseSlug ? set({ caseSlug: null }) : set({ openPanel: null })),
}));

// ---- Movement input (mutable, read every frame; no React re-renders) ----
export const motion = {
  from: placeById.home.tile as Tile,
  to: placeById.home.tile as Tile,
  t: 1, // 0..1 progress from -> to
  facing: 0,
  held: null as Dir | null,
  pending: null as Dir | null,
  queue: [] as Tile[],
};

export function press(d: Dir) {
  motion.held = d;
  motion.pending = d;
  motion.queue = [];
}
export function release(d?: Dir) {
  if (!d || motion.held === d) motion.held = null;
}

/** Walk to a tile via BFS, starting from wherever the avatar is heading. */
export function travelTo(t: Tile) {
  motion.held = motion.pending = null;
  motion.queue = findPath(motion.to, t);
}

/** Called each frame when idle: returns the next tile to step to, if any. */
export function nextStep(): Tile | null {
  const [c, r] = motion.to;
  const dir = motion.pending ?? motion.held;
  motion.pending = null;
  if (dir) {
    const [dc, dr] = DELTA[dir];
    motion.facing = Math.atan2(dc, dr);
    return isWalkable(c + dc, r + dr) ? [c + dc, r + dr] : null;
  }
  const n = motion.queue.shift();
  if (n) motion.facing = Math.atan2(n[0] - c, n[1] - r);
  return n ?? null;
}
