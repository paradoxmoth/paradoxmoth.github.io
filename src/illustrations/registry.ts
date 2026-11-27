import type { ComponentType } from "react";
import type { Motif, Topic } from "../data/schema";
import { Arch } from "./Arch";
import { Astrolabe } from "./Astrolabe";
import { MOTIF_CATALOG, type MotifId } from "./catalog";
import { Dome } from "./Dome";
import { Fern } from "./Fern";
import { GoldenSpiral } from "./GoldenSpiral";
import { Hourglass } from "./Hourglass";
import { Icosahedron } from "./Icosahedron";
import { IonicColumn } from "./IonicColumn";
import { Labyrinth } from "./Labyrinth";
import { LunaMoth } from "./LunaMoth";
import { Nautilus } from "./Nautilus";
import { Scales } from "./Scales";

export interface IllustrationProps {
  className?: string;
  /** Hovered / tapped. Most illustrations react through CSS; JS-driven ones (icosahedron) read this. */
  active?: boolean;
}

type Entry = { category: Motif["category"]; component: ComponentType<IllustrationProps> };

const COMPONENTS: Record<MotifId, ComponentType<IllustrationProps>> = {
  "ionic-column": IonicColumn,
  arch: Arch,
  dome: Dome,
  scales: Scales,
  hourglass: Hourglass,
  labyrinth: Labyrinth,
  nautilus: Nautilus,
  "luna-moth": LunaMoth,
  fern: Fern,
  astrolabe: Astrolabe,
  "golden-spiral": GoldenSpiral,
  icosahedron: Icosahedron,
};

/** motif.id → illustration. One illustration can serve many topics. */
export const ILLUSTRATIONS: Record<string, Entry> = Object.fromEntries(
  (Object.keys(MOTIF_CATALOG) as MotifId[]).map((id) => [id, { category: MOTIF_CATALOG[id], component: COMPONENTS[id] }]),
);

const IDS = Object.keys(ILLUSTRATIONS);

/** The topic's illustration; topics without a known motif get a stable pick based on the date. */
export function resolveIllustration(topic: Topic): ComponentType<IllustrationProps> {
  const id = topic.motif?.id;
  if (id && ILLUSTRATIONS[id]) return ILLUSTRATIONS[id].component;
  if (id) console.warn(`[motif] ${topic.date}: no illustration "${id}", using a fallback`);
  const hash = [...topic.date].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return ILLUSTRATIONS[IDS[hash % IDS.length]].component;
}
