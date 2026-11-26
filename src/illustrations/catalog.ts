import type { Motif } from "../data/schema";

/**
 * motif.id → category for every illustration that exists.
 * Plain data (no React), so the content validator can import it too.
 */
export const MOTIF_CATALOG = {
  "ionic-column": "architecture",
  scales: "philosophy",
  nautilus: "biology",
  astrolabe: "geometry",
} as const satisfies Record<string, Motif["category"]>;

export type MotifId = keyof typeof MOTIF_CATALOG;
