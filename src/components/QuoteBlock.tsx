import { LANGS, type Quote, type Tri } from "../data/schema";
import { joinTri, useLangs } from "../state/LangContext";
import { TriText } from "./TriText";

const KIND_LABEL: Record<Quote["kind"], Tri> = {
  literature: { en: "Literature", zh: "文学", de: "Literatur" },
  film: { en: "Film", zh: "电影", de: "Film" },
};
const TRANSLATION_LABEL: Tri = { en: "Translation", zh: "译本", de: "Übersetzung" };
const LANG_SHORT = { en: "EN", zh: "中", de: "DE" } as const;

export function QuoteBlock({ quote }: { quote: Quote }) {
  const { langs } = useLangs();
  const { source } = quote;
  // Only mention translations for languages that are on screen.
  const translations = LANGS.filter((l) => langs.includes(l) && source.translation?.[l]).map(
    (l) => `${LANG_SHORT[l]} ${source.translation![l]}`,
  );

  return (
    <figure className="flex flex-col gap-4">
      <p className="label-caps text-cloud-dark">{joinTri(KIND_LABEL[quote.kind], langs)}</p>

      {quote.original && <p className="font-serif text-base italic text-slate">{quote.original}</p>}

      <blockquote>
        <TriText tri={quote.text} variant="quote" />
      </blockquote>

      <figcaption className="font-serif text-sm text-slate-2">
        <span>— {source.creator}, </span>
        <cite className="italic">{source.work}</cite>
        {source.year !== undefined && <span> ({source.year})</span>}
        {source.locator && <span>, {source.locator}</span>}
        {translations.length > 0 && (
          <span className="mt-1 block text-xs text-cloud-dark">
            {joinTri(TRANSLATION_LABEL, langs, " / ")}: {translations.join(" · ")}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
