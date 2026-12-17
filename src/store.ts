import { create } from "zustand";
import { placeAt, placeById, places, type PlaceId } from "./places";
import { findPath, isWalkable, SPARKS, toWorld, type Tile } from "./World/grid";

export type Dir = "up" | "down" | "left" | "right";
const DELTA: Record<Dir, Tile> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export const XP_STAMP = 20;
export const XP_SPARK = 10;
export const XP_WIN = 15;

/** The 13 Kenney Mini Characters (public/models/people/character-<id>.glb). */
export const CHARACTERS = ["female-a", "male-a", "female-b", "male-b", "female-c", "male-c", "female-d", "male-d", "female-e", "male-e", "female-f", "male-f", "male-g"];
export type Look = { char: number };
export const DEFAULT_LOOK: Look = { char: 0 };
export const randomLook = (): Look => ({ char: Math.floor(Math.random() * CHARACTERS.length) });

/** Deep links: "#about", "#projects", "#projects/<slug>"… open the world at that place with its panel open. */
export function parseHash(h = location.hash): { place: PlaceId; slug: string | null } | null {
  const [section = "", slug = ""] = decodeURIComponent(h.replace(/^#\/?/, "")).split("/");
  return section in placeById ? { place: section as PlaceId, slug: slug || null } : null;
}

// ---- XP and shop locks ----
type Progress = { visited: PlaceId[]; found: number[]; wins: string[] };
export const xpOf = (s: Progress) => s.visited.length * XP_STAMP + s.found.length * XP_SPARK + s.wins.length * XP_WIN;
/** A shop is locked until you have its XP (a shop you've already been inside stays open). */
export const isLocked = (id: PlaceId, s: Progress) => !s.visited.includes(id) && xpOf(s) < (placeById[id].unlockXP ?? 0);

// ---- Saved progress (stamps, sparks, badge) ----
const KEY = "sw.progress";
type Saved = { visited: PlaceId[]; found: number[]; badge: boolean; look: Look | null; tourSeen: boolean; wins: string[] };
function load(): Saved {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      visited: Array.isArray(p.visited) ? p.visited.filter((id: string) => id in placeById) : [],
      found: Array.isArray(p.found) ? p.found.filter((n: unknown) => typeof n === "number" && n < SPARKS.length) : [],
      badge: !!p.badge,
      look: p.look && typeof p.look.char === "number" ? { char: p.look.char % CHARACTERS.length } : null,
      tourSeen: !!p.tourSeen,
      wins: Array.isArray(p.wins) ? p.wins.filter((w: unknown) => typeof w === "string") : [],
    };
  } catch {
    return { visited: [], found: [], badge: false, look: null, tourSeen: false, wins: [] };
  }
}
function save({ visited, found, badge, look, tourSeen, wins }: Saved) {
  try { localStorage.setItem(KEY, JSON.stringify({ visited, found, badge, look, tourSeen, wins })); } catch { /* private mode */ }
}

type GameState = Saved & {
  phase: "loading" | "intro" | "avatar" | "play";
  draft: Look;                // avatar being edited in the builder
  setDraft: (l: Look) => void;
  editAvatar: () => void;     // reopen the builder from the map
  saveAvatar: () => void;
  entering: boolean;          // the builder was opened from the landing (so the tour follows it)
  tour: number | null;        // product tour step (1-based); starts right after the explorer is picked
  setTour: (n: number | null) => void;
  winGame: (game: string) => boolean; // true the first time this game is won (earns XP)
  worldReady: boolean;        // the 3D world has rendered (the loader then finishes its count)
  ready: () => void;
  start: () => void;          // loader finished: show the opener, or jump straight to a deep link
  justStamped: PlaceId | null; // place whose stamp was earned by the panel now open (stamp slam)
  enter: () => void;          // leave the opener and start walking
  mapOpen: boolean;
  setMap: (open: boolean) => void;
  toast: { title: string; xp: number; id?: PlaceId } | null;
  aha: number | null;         // index of the spark just found
  unlocks: PlaceId[];         // shops just unlocked, announced one by one once nothing else is open
  lockNudge: number;          // bumps when you try to enter a locked shop (the sheet shakes)
  badgeOpen: boolean;
  tile: Tile;                 // tile the avatar last arrived on
  activePlace: PlaceId | null; // place the avatar is standing on
  openPanel: PlaceId | null;
  caseSlug: string | null;    // case study open inside the Projects panel
  openCase: (slug: string | null) => void;
  arrive: (t: Tile) => void;
  interact: () => void;
  close: () => void;          // Esc: closes the top-most thing
  closePanel: () => void;
  jump: (place: PlaceId, slug?: string | null) => void;
};

const HOME = placeById.home.tile;

export const useGame = create<GameState>((set, get) => {
  const visit = (id: PlaceId) => {
    if (get().visited.includes(id)) return;
    set({ visited: [...get().visited, id], justStamped: id, toast: { title: `Stamp collected: ${placeById[id].name}`, xp: XP_STAMP, id } });
    save(get());
  };
  const maybeBadge = () => {
    if (get().badge || get().visited.length < places.length) return;
    set({ badge: true, badgeOpen: true });
    save(get());
  };
  return {
    ...load(),
    phase: "loading",
    worldReady: false,
    justStamped: null,
    ready: () => set({ worldReady: true }),
    start: () => {
      if (get().phase !== "loading") return;
      const d = parseHash();
      if (d) get().jump(d.place, d.slug);
      else set({ phase: "intro" });
    },
    enter: () => {
      if (get().phase !== "intro") return;
      // Landing → pick your explorer (your last pick is preselected) → the island tour.
      set({ phase: "avatar", draft: get().look ?? DEFAULT_LOOK, entering: true });
    },
    draft: DEFAULT_LOOK,
    setDraft: (draft) => set({ draft }),
    entering: false,
    editAvatar: () => set({ entering: false, phase: "avatar", draft: get().look ?? DEFAULT_LOOK, mapOpen: false, openPanel: null, tour: null }),
    saveAvatar: () => {
      const fromLanding = get().entering;
      set({ look: get().draft, phase: "play", entering: false, tour: fromLanding && !get().tourSeen ? 1 : null });
      save(get());
    },
    tour: null,
    setTour: (tour) => {
      if (tour !== null && get().openPanel) return; // never run the tour on top of an open place
      set({ tour });
      if (tour === null && !get().tourSeen) {
        set({ tourSeen: true });
        save(get());
      }
    },
    winGame: (game) => {
      if (get().wins.includes(game)) return false;
      set({ wins: [...get().wins, game] });
      save(get());
      return true;
    },
    mapOpen: false,
    setMap: (mapOpen) => set({ mapOpen }),
    toast: null,
    aha: null,
    unlocks: [],
    lockNudge: 0,
    badgeOpen: false,
    tile: HOME,
    activePlace: "home",
    openPanel: null,
    caseSlug: null,
    openCase: (caseSlug) => set({ caseSlug }),
    arrive: (t) => {
      set({ tile: t, activePlace: placeAt(t[0], t[1])?.id ?? null });
      const i = SPARKS.findIndex((s) => s[0] === t[0] && s[1] === t[1]);
      if (i >= 0 && !get().found.includes(i) && get().tour === null) { // sparks stay hidden during the tour
        set({ found: [...get().found, i], aha: i });
        save(get());
      }
    },
    interact: () => {
      const p = get().activePlace;
      if (!p || get().openPanel || get().tour !== null) return; // no entering shops while the tour runs
      if (isLocked(p, get())) { set({ lockNudge: get().lockNudge + 1 }); return; }
      set({ openPanel: p, caseSlug: null, justStamped: null });
      visit(p);
    },
    close: () => {
      const s = get();
      if (s.badgeOpen) set({ badgeOpen: false });
      else if (s.tour !== null) s.setTour(null);
      else if (s.aha !== null) set({ aha: null });
      else if (s.mapOpen) set({ mapOpen: false });
      else if (s.caseSlug) set({ caseSlug: null });
      else if (s.openPanel) s.closePanel();
    },
    closePanel: () => {
      set({ openPanel: null, caseSlug: null });
      maybeBadge();
    },
    jump: (place, slug = null) => {
      const tile = placeById[place].tile;
      motion.from = motion.to = tile;
      motion.t = 1;
      motion.queue = [];
      motion.held = motion.pending = null;
      set({ phase: "play", mapOpen: false, aha: null, tile, activePlace: place, openPanel: place, caseSlug: slug, justStamped: null });
      visit(place);
    },
  };
});

export const useXP = () => useGame(xpOf);

// Announce each shop the moment your XP opens it.
let wasLocked = places.filter((p) => isLocked(p.id, useGame.getState())).map((p) => p.id);
useGame.subscribe((s) => {
  const nowOpen = wasLocked.filter((id) => !isLocked(id, s));
  if (!nowOpen.length) return;
  wasLocked = wasLocked.filter((id) => !nowOpen.includes(id));
  useGame.setState({ unlocks: [...s.unlocks, ...nowOpen] });
});

// Keep the URL shareable: an open panel is reflected in the hash.
useGame.subscribe((s, p) => {
  if (s.openPanel === p.openPanel && s.caseSlug === p.caseSlug) return;
  const hash = s.openPanel ? `#${s.openPanel}${s.caseSlug ? `/${s.caseSlug}` : ""}` : "";
  history.replaceState(null, "", location.pathname + location.search + hash);
});

// ---- Movement input (mutable, read every frame; no React re-renders) ----
export const motion = {
  from: HOME as Tile,
  to: HOME as Tile,
  t: 1, // 0..1 progress from -> to
  x: toWorld(...HOME)[0], // avatar world position, written by the avatar, read by the camera
  z: toWorld(...HOME)[1],
  facing: 0,
  walking: false,
  held: null as Dir | null,
  pending: null as Dir | null,
  queue: [] as Tile[],
};

export function press(d: Dir) {
  motion.held = d;
  motion.pending = d;
  motion.queue = [];
  if (useGame.getState().aha !== null) useGame.setState({ aha: null });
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
  const g = useGame.getState();
  if (g.phase !== "play" || g.openPanel || g.mapOpen || g.badgeOpen) {
    motion.pending = null;
    motion.queue = [];
    return null;
  }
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
