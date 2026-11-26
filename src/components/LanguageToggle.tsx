import { Fragment } from "react";
import { LANGS, type Lang } from "../data/schema";
import { useLangs } from "../state/LangContext";

const SHORT: Record<Lang, string> = { en: "EN", zh: "中", de: "DE" };
const NAME: Record<Lang, string> = { en: "English", zh: "简体中文", de: "Deutsch" };

export function LanguageToggle() {
  const { langs, toggle } = useLangs();

  return (
    <div role="group" aria-label="Languages · 语言 · Sprachen" className="flex items-center gap-1.5">
      {LANGS.map((lang, i) => {
        const on = langs.includes(lang);
        const isLast = on && langs.length === 1;
        return (
          <Fragment key={lang}>
            {i > 0 && (
              <span aria-hidden="true" className="text-sm text-cloud-dark">
                ·
              </span>
            )}
            <button
              type="button"
              aria-pressed={on}
              aria-label={NAME[lang]}
              title={isLast ? `${NAME[lang]} — at least one language stays on` : NAME[lang]}
              onClick={() => toggle(lang)}
              className={[
                "min-w-11 rounded-outline border px-3 py-0.5 text-sm transition-colors duration-300",
                lang === "zh" ? "font-zh" : "font-serif tracking-wide",
                on
                  ? "border-slate bg-slate text-ivory-light"
                  : "border-cloud-dark text-slate-2 hover:border-slate hover:text-slate",
                isLast ? "cursor-default" : "cursor-pointer",
              ].join(" ")}
            >
              {SHORT[lang]}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
