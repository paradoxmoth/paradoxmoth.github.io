import type { ReactNode } from "react";
import type { Tri } from "../data/schema";
import { joinTri, useLangs } from "../state/LangContext";
import { LanguageToggle } from "./LanguageToggle";
import { MothLogo } from "./MothLogo";

const TAGLINE: Tri = { en: "One debate a day", zh: "每日一辩", de: "Jeden Tag eine Debatte" };
const CREDIT: Tri = {
  en: "Quotations are cited with their source and translation.",
  zh: "所有引文均注明出处与译本。",
  de: "Alle Zitate mit Quelle und Übersetzung.",
};

export function Layout({ children }: { children: ReactNode }) {
  const { langs } = useLangs();
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-slate">
      <header className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-double border-stone py-6">
          <a href="/" className="flex items-center gap-3 no-underline">
            <MothLogo className="h-9 w-9 text-slate" />
            <span className="font-display text-lg font-semibold tracking-wide">Paradox Moth</span>
          </a>
          <LanguageToggle />
        </div>
      </header>

      <div className="mx-auto w-full max-w-page flex-1 px-4 pt-10 md:px-8">{children}</div>

      <footer className="mt-24 bg-slate text-cloud md:mt-30">
        <div className="mx-auto flex max-w-page flex-col gap-2 px-4 py-12 font-serif text-sm md:flex-row md:justify-between md:px-8">
          <p>
            <span className="font-display font-semibold text-ivory-light">Paradox Moth</span> — {joinTri(TAGLINE, langs)}
          </p>
          <p>{joinTri(CREDIT, langs, " ")}</p>
        </div>
      </footer>
    </div>
  );
}
