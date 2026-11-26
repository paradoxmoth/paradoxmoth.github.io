import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { z } from "zod";
import { LANGS, LangSchema, type Lang, type Tri } from "../data/schema";

const STORAGE_KEY = "paradoxmoth.langs";
const DEFAULT_LANGS: Lang[] = ["en"];
const StoredSchema = z.array(LangSchema).min(1);

/** Dedupe and put into display order EN → 中 → DE. */
function normalize(langs: readonly Lang[]): Lang[] {
  return LANGS.filter((l) => langs.includes(l));
}

function readStored(): Lang[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LANGS;
    const parsed = StoredSchema.safeParse(JSON.parse(raw));
    return parsed.success ? normalize(parsed.data) : DEFAULT_LANGS;
  } catch {
    return DEFAULT_LANGS;
  }
}

interface LangState {
  /** Selected languages, always 1–3 and in display order. */
  langs: Lang[];
  /** Turn a language on or off. The last selected language cannot be turned off. */
  toggle: (lang: Lang) => void;
}

const LangContext = createContext<LangState>({ langs: DEFAULT_LANGS, toggle: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [langs, setLangs] = useState<Lang[]>(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(langs));
    } catch {
      // Private mode or blocked storage: the choice just won't persist.
    }
    document.documentElement.lang = langs[0] === "zh" ? "zh-Hans" : langs[0];
  }, [langs]);

  const value = useMemo<LangState>(
    () => ({
      langs,
      toggle: (lang) =>
        setLangs((cur) => {
          if (!cur.includes(lang)) return normalize([...cur, lang]);
          return cur.length === 1 ? cur : cur.filter((l) => l !== lang);
        }),
    }),
    [langs],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLangs(): LangState {
  return useContext(LangContext);
}

/** One-line label in the selected languages, e.g. "Pro · 正方". */
export function joinTri(tri: Tri, langs: readonly Lang[], sep = " · "): string {
  return langs.map((l) => tri[l]).join(sep);
}
