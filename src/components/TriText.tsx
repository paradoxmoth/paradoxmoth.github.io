import { LANGS, type Lang, type Tri } from "../data/schema";
import { useLangs } from "../state/LangContext";

type Variant = "display" | "listing" | "claim" | "quote" | "lede";

/** Size + family for the first (primary) language and for the ones below it. */
const STYLES: Record<Variant, { family: string; first: string; rest: string }> = {
  display: {
    family: "font-display",
    first: "text-display-sm md:text-display lg:text-display-lg font-semibold",
    rest: "text-lg md:text-display-sm font-medium",
  },
  listing: {
    family: "font-display",
    first: "text-lg md:text-display-sm font-semibold",
    rest: "text-base font-medium",
  },
  claim: {
    family: "font-serif",
    first: "text-lg font-semibold",
    rest: "text-base",
  },
  quote: {
    family: "font-serif",
    first: "text-base",
    rest: "text-sm",
  },
  lede: {
    family: "font-serif italic",
    first: "text-base",
    rest: "text-sm",
  },
};

/** Each following language is one shade lighter. */
const TONES = ["text-slate", "text-slate-2", "text-cloud-dark"];

interface Props {
  tri: Tri;
  variant: Variant;
  /** Override the user's selected languages. */
  langs?: readonly Lang[];
  className?: string;
}

export function TriText({ tri, variant, langs, className = "" }: Props) {
  const { langs: selected } = useLangs();
  const shown = langs ?? selected;
  const s = STYLES[variant];
  const ordered = LANGS.filter((l) => shown.includes(l));
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {ordered.map((lang, i) => {
        const size = i === 0 ? s.first : s.rest;
        // Chinese always uses Noto Serif SC (Song style); big headings get a tighter line height.
        const family = lang === "zh" ? "font-zh not-italic" : s.family;
        const zhLeading = lang === "zh" ? (variant === "display" ? "leading-[1.4]" : "leading-[1.8]") : "";
        return (
          <p key={lang} lang={lang === "zh" ? "zh-Hans" : lang} className={`${family} ${size} ${zhLeading} ${TONES[i]}`}>
            {tri[lang]}
          </p>
        );
      })}
    </div>
  );
}
