import type { ComponentType } from "react";
import type { Motif, Topic } from "../data/schema";
import { Astrolabe } from "./Astrolabe";
import { IonicColumn } from "./IonicColumn";
import { Nautilus } from "./Nautilus";
import { Scales } from "./Scales";

export interface IllustrationProps {
  className?: string;
}

type Entry = { category: Motif["category"]; component: ComponentType<IllustrationProps> };

/** motif.id → illustration. One illustration can serve many topics. */
export const ILLUSTRATIONS: Record<string, Entry> = {
  "ionic-column": { category: "architecture", component: IonicColumn },
  scales: { category: "philosophy", component: Scales },
  nautilus: { category: "biology", component: Nautilus },
  astrolabe: { category: "geometry", component: Astrolabe },
};

const IDS = Object.keys(ILLUSTRATIONS);

/** The topic's illustration; topics without a known motif get a stable pick based on the date. */
export function resolveIllustration(topic: Topic): ComponentType<IllustrationProps> {
  const id = topic.motif?.id;
  if (id && ILLUSTRATIONS[id]) return ILLUSTRATIONS[id].component;
  if (id) console.warn(`[motif] ${topic.date}: no illustration "${id}", using a fallback`);
  const hash = [...topic.date].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return ILLUSTRATIONS[IDS[hash % IDS.length]].component;
}
