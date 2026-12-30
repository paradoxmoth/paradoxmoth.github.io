import type { ComponentType } from "react";
import type { Motif, Topic } from "../data/schema";
import { Arch } from "./Arch";
import { Astrolabe } from "./Astrolabe";
import { Book } from "./Book";
import { Bridge } from "./Bridge";
import { Candle } from "./Candle";
import { Compasses } from "./Compasses";
import { Dandelion } from "./Dandelion";
import { Dome } from "./Dome";
import { Fern } from "./Fern";
import { GoldenSpiral } from "./GoldenSpiral";
import { Honeybee } from "./Honeybee";
import { Hourglass } from "./Hourglass";
import { Icosahedron } from "./Icosahedron";
import { IonicColumn } from "./IonicColumn";
import { Knot } from "./Knot";
import { Labyrinth } from "./Labyrinth";
import { Lighthouse } from "./Lighthouse";
import { LunaMoth } from "./LunaMoth";
import { Masks } from "./Masks";
import { Nautilus } from "./Nautilus";
import { Oak } from "./Oak";
import { Orrery } from "./Orrery";
import { Scales } from "./Scales";
import { Staircase } from "./Staircase";
import { MOTIF_CATALOG, type MotifId } from "./catalog";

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
  staircase: Staircase,
  bridge: Bridge,
  lighthouse: Lighthouse,
  scales: Scales,
  hourglass: Hourglass,
  labyrinth: Labyrinth,
  candle: Candle,
  book: Book,
  masks: Masks,
  nautilus: Nautilus,
  "luna-moth": LunaMoth,
  fern: Fern,
  oak: Oak,
  honeybee: Honeybee,
  dandelion: Dandelion,
  astrolabe: Astrolabe,
  "golden-spiral": GoldenSpiral,
  icosahedron: Icosahedron,
  compasses: Compasses,
  orrery: Orrery,
  knot: Knot,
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
