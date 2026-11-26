import type { ReactNode } from "react";
import { Link, NavLink } from "react-router";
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
const NAV: { to: string; label: Tri }[] = [
  { to: "/", label: { en: "Today", zh: "今日", de: "Heute" } },
  { to: "/archive", label: { en: "Archive", zh: "往期", de: "Archiv" } },
];

export function Layout({ children }: { children: ReactNode }) {
  const { langs } = useLangs();
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-slate">
      <header className="mx-auto w-full max-w-page px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-double border-stone py-6">
          <Link to="/" className="moth-link flex items-center gap-3 no-underline">
            <MothLogo className="h-9 w-9 text-slate" />
            <span className="font-display text-lg font-semibold tracking-wide">Paradox Moth</span>
          </Link>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {/* Nav uses only the primary language to stay short. */}
            <nav aria-label="Main" className="flex items-center gap-6">
              {NAV.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({ isActive }) =>
                    `label-caps no-underline transition-colors duration-300 ${
                      isActive ? "text-slate underline decoration-clay decoration-2" : "text-cloud-dark hover:text-slate"
                    }`
                  }
                >
                  {label[langs[0]]}
                </NavLink>
              ))}
            </nav>
            <LanguageToggle />
          </div>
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
