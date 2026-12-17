import { places } from "../places";

// City tile grid on an island. Row 0 is the far (north) edge. '#' = land, '.' = water.
const FULL = "###############";
const MAP = [
  "...#########...",
  "..###########..",
  ".#############.",
  FULL, FULL, FULL, FULL, FULL, FULL, FULL,
  ".#############.",
  "..###########..",
  "...#########...",
];

export const COLS = MAP[0].length;
export const ROWS = MAP.length;
export type Tile = [number, number]; // [col, row]

export const isLand = (c: number, r: number) => MAP[r]?.[c] === "#";

/** Streets: three avenues (rows 3, 6, 9), three cross streets (cols 3, 7, 11) and a spur down to Home Base. */
export const isRoad = (c: number, r: number) =>
  isLand(c, r) && (r === 3 || r === 6 || r === 9 || ((c === 3 || c === 7 || c === 11) && r > 3 && r < 9) || (c === 7 && r === 10));

const row = (r: number, cols: number[]): Tile[] => cols.map((c) => [c, r]);

// ---- Decor config (everything here blocks its tile) ----
export const HOUSES: Tile[] = [
  ...row(2, [2, 3, 4, 5, 9, 10, 11, 12]),
  ...row(5, [0, 1, 2, 8, 9, 10]),
  ...row(8, [4, 5, 6]), // cols 12–14 of row 8 are the Arcade Pier
];
export const TREES: Tile[] = [
  [4, 0], [7, 0], [10, 0], [0, 4], [2, 4], [5, 4], [9, 4], [13, 4],
  [1, 7], [5, 7], [9, 7], [13, 7], [1, 10], [3, 10], [13, 10], [4, 11], [9, 11],
];
export const PALMS: Tile[] = [[2, 11], [12, 11]];
export const FOOD_CART: Tile = [5, 10];

/** Hidden sparks: walking onto one reveals a fun fact (one per `profile.personality` line). */
export const SPARKS: Tile[] = [[3, 4], [11, 7], [0, 6], [14, 3], [10, 11]];

/** Tiles a place's building or landmark stands on. Shops are 3 tiles wide, on the row behind the disc. */
export const placeFootprint = (p: (typeof places)[number]): Tile[] =>
  p.shop ? row(p.tile[1] - 1, [p.tile[0] - 1, p.tile[0], p.tile[0] + 1]) : [[p.tile[0] - 1, p.tile[1]]];

export const BLOCKED: Tile[] = [...HOUSES, ...TREES, ...PALMS, FOOD_CART, ...places.flatMap(placeFootprint)];

const blocked = new Set(BLOCKED.map(([c, r]) => `${c},${r}`));
export const isWalkable = (c: number, r: number) => isLand(c, r) && !blocked.has(`${c},${r}`);

export const landTiles: Tile[] = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (isLand(c, r)) landTiles.push([c, r]);

/** World-space x/z for a tile centre. */
export const toWorld = (c: number, r: number): [number, number] => [c - (COLS - 1) / 2, r - (ROWS - 1) / 2];

const DIRS: Tile[] = [[0, -1], [0, 1], [-1, 0], [1, 0]];

/** Shortest walkable path from `from` to `to`, excluding `from`. Empty if unreachable. */
export function findPath(from: Tile, to: Tile): Tile[] {
  if (!isWalkable(to[0], to[1])) return [];
  const key = (t: Tile) => `${t[0]},${t[1]}`;
  const prev = new Map<string, Tile | null>([[key(from), null]]);
  const queue: Tile[] = [from];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur[0] === to[0] && cur[1] === to[1]) {
      const path: Tile[] = [];
      for (let t: Tile | null = cur; t && key(t) !== key(from); t = prev.get(key(t)) ?? null) path.unshift(t);
      return path;
    }
    for (const [dc, dr] of DIRS) {
      const n: Tile = [cur[0] + dc, cur[1] + dr];
      if (isWalkable(n[0], n[1]) && !prev.has(key(n))) {
        prev.set(key(n), cur);
        queue.push(n);
      }
    }
  }
  return [];
}
