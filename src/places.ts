// Places config. Add new places (e.g. the Arcade Pier) here later.
export type PlaceId = "home" | "about" | "projects" | "experience" | "testimonials" | "contact" | "arcade";

export type Place = {
  id: PlaceId;
  name: string;       // landmark name
  section: string;    // portfolio section it opens (also the shop sign)
  level: string;      // caps label for banners
  tile: [number, number]; // [col, row] of the disc, on the street in front of the shop
  shop: boolean;      // true = a 3-tile-wide shop on the row behind the disc; false = landmark beside the disc
  accent: string;
  base: string;       // darker shade for 3D edges
  unlockXP?: number;  // shop stays locked until the explorer has this much XP (About and Contact are always open)
};

export const places: Place[] = [
  { id: "home", name: "Home Base", section: "Start here", level: "Start", tile: [7, 10], shop: false, accent: "#14B8A6", base: "#0E8C7E" },
  { id: "about", name: "The Passport Office", section: "About me", level: "Level 1", tile: [1, 9], shop: true, accent: "#FF7A59", base: "#D9532F" },
  { id: "projects", name: "The Studio District", section: "Projects", level: "Level 2", tile: [9, 9], shop: true, accent: "#7C5CFF", base: "#5638D6", unlockXP: 40 },
  { id: "experience", name: "The Railway", section: "Experience", level: "Level 3", tile: [5, 6], shop: true, accent: "#3D6BFF", base: "#2448C9", unlockXP: 60 },
  { id: "testimonials", name: "The Café", section: "Testimonials", level: "Level 4", tile: [13, 6], shop: true, accent: "#FFB020", base: "#D98A00", unlockXP: 90 },
  { id: "contact", name: "The Post Office", section: "Contact", level: "Level 5", tile: [7, 3], shop: true, accent: "#FF5CA8", base: "#D63A85" },
  { id: "arcade", name: "The Arcade Pier", section: "Arcade", level: "Bonus", tile: [13, 9], shop: true, accent: "#22C55E", base: "#15934A", unlockXP: 120 },
];

export const placeById = Object.fromEntries(places.map((p) => [p.id, p])) as Record<PlaceId, Place>;

export const placeAt = (c: number, r: number) =>
  places.find((p) => p.tile[0] === c && p.tile[1] === r) ?? null;
