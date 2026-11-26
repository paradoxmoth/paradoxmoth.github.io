import { z } from "zod";

/** Display order everywhere: EN → 中 → DE. */
export const LANGS = ["en", "zh", "de"] as const;
export const LangSchema = z.enum(LANGS);
export type Lang = z.infer<typeof LangSchema>;

const nonEmpty = z.string().trim().min(1);

export const TriSchema = z.object({
  en: nonEmpty,
  zh: nonEmpty,
  de: nonEmpty,
});
export type Tri = z.infer<typeof TriSchema>;

export const QuoteSchema = z.object({
  kind: z.enum(["literature", "film"]),
  originalLang: z.enum(["en", "zh", "de", "other"]),
  /** Original text, when it is not one of the three site languages (e.g. Latin). */
  original: nonEmpty.optional(),
  text: TriSchema,
  source: z.object({
    work: nonEmpty,
    creator: nonEmpty,
    year: z.number().int().optional(),
    /** Chapter, act, line number… */
    locator: nonEmpty.optional(),
    /** Translation used per language, e.g. { de: "Luther 1912" }. */
    translation: z.partialRecord(LangSchema, nonEmpty).optional(),
  }),
  publicDomain: z.boolean(),
});
export type Quote = z.infer<typeof QuoteSchema>;

export const SideSchema = z.object({
  claim: TriSchema,
  quotes: z.array(QuoteSchema).min(1).max(2),
});
export type Side = z.infer<typeof SideSchema>;

/** §10.4 — illustration motif. Optional until the illustrations exist (M3.5). */
export const MotifSchema = z.object({
  category: z.enum(["architecture", "philosophy", "biology", "geometry"]),
  id: nonEmpty,
});
export type Motif = z.infer<typeof MotifSchema>;

export const TopicSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD"),
  question: TriSchema,
  pro: SideSchema,
  con: SideSchema,
  tags: z.array(nonEmpty).optional(),
  motif: MotifSchema.optional(),
});
export type Topic = z.infer<typeof TopicSchema>;
