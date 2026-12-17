import { places } from "../places";

// Island tile grid. Row 0 is the far (top) edge, row 10 the near (bottom) edge.
// '#' = land, '.' = water.
const MAP = [
  "..###..",
  ".#####.",
  "#######",
  "######.",
  ".#####.",
  ".#####.",
  "#######",
  "######.",
  ".#####.",
  ".#####.",
  "..###..",
];

export const COLS = MAP[0].length;
export const ROWS = MAP.length;
export type Tile = [number, number]; // [col, row]

// Tiles occupied by props and landmarks (not walkable).
export const BLOCKED: Tile[] = [
  [0, 2], // palm
  [6, 6], // palm
  [2, 8], // food cart
  ...places.map((p) => [p.tile[0], p.tile[1] - 1] as Tile), // landmark behind each disc
];

export const isLand = (c: number, r: number) => MAP[r]?.[c] === "#";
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
