// Places config. Add new places (e.g. the Arcade Pier) here later.
export type PlaceId = "home" | "about" | "projects" | "experience" | "testimonials" | "contact";

export type Place = {
  id: PlaceId;
  name: string;       // landmark name
  section: string;    // portfolio section it opens
  level: string;      // caps label for banners
  tile: [number, number]; // [col, row] of the disc; the landmark sits on the tile behind it (row - 1)
  accent: string;
  base: string;       // darker shade for 3D edges
};

export const places: Place[] = [
  { id: "home", name: "Home Base", section: "Start here", level: "Start", tile: [3, 9], accent: "#14B8A6", base: "#0E8C7E" },
  { id: "about", name: "The Passport Office", section: "About me", level: "Level 1", tile: [1, 7], accent: "#FF7A59", base: "#D9532F" },
  { id: "projects", name: "The Studio District", section: "Projects", level: "Level 2", tile: [5, 6], accent: "#7C5CFF", base: "#5638D6" },
  { id: "experience", name: "The Railway", section: "Experience", level: "Level 3", tile: [1, 3], accent: "#3D6BFF", base: "#2448C9" },
  { id: "testimonials", name: "The Café", section: "Testimonials", level: "Level 4", tile: [5, 2], accent: "#FFB020", base: "#D98A00" },
  { id: "contact", name: "The Post Office", section: "Contact", level: "Level 5", tile: [3, 1], accent: "#FF5CA8", base: "#D63A85" },
];

export const placeById = Object.fromEntries(places.map((p) => [p.id, p])) as Record<PlaceId, Place>;

export const placeAt = (c: number, r: number) =>
  places.find((p) => p.tile[0] === c && p.tile[1] === r) ?? null;
