import type { Motif } from "../data/schema";

/**
 * motif.id → category for every illustration that exists.
 * Plain data (no React), so the content validator can import it too.
 */
export const MOTIF_CATALOG = {
  // architecture
  "ionic-column": "architecture",
  arch: "architecture",
  dome: "architecture",
  staircase: "architecture",
  bridge: "architecture",
  lighthouse: "architecture",
  // philosophy
  scales: "philosophy",
  hourglass: "philosophy",
  labyrinth: "philosophy",
  candle: "philosophy",
  book: "philosophy",
  masks: "philosophy",
  // biology
  nautilus: "biology",
  "luna-moth": "biology",
  fern: "biology",
  oak: "biology",
  honeybee: "biology",
  dandelion: "biology",
  // geometry
  astrolabe: "geometry",
  "golden-spiral": "geometry",
  icosahedron: "geometry",
  compasses: "geometry",
  orrery: "geometry",
  knot: "geometry",
} as const satisfies Record<string, Motif["category"]>;

export type MotifId = keyof typeof MOTIF_CATALOG;
