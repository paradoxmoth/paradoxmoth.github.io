import type { Side, Tri } from "../data/schema";
import { joinTri, useLangs } from "../state/LangContext";
import { QuoteBlock } from "./QuoteBlock";
import { TriText } from "./TriText";

const LOOK: Record<"pro" | "con", { label: Tri; card: string; rule: string; tag: string }> = {
  pro: {
    label: { en: "Pro", zh: "正方", de: "Dafür" },
    card: "bg-ivory-light border border-stone",
    rule: "border-clay",
    tag: "bg-clay text-slate",
  },
  con: {
    label: { en: "Con", zh: "反方", de: "Dagegen" },
    card: "bg-oat",
    rule: "border-slate",
    tag: "bg-slate text-ivory-light",
  },
};

export function SideCard({ side, stance }: { side: Side; stance: "pro" | "con" }) {
  const { langs } = useLangs();
  const look = LOOK[stance];
  return (
    <article className={`rounded-card p-6 md:p-8 ${look.card}`}>
      <div className={`flex flex-col gap-8 border-l-2 pl-5 md:pl-6 ${look.rule}`}>
        <header className="flex flex-col gap-4">
          <span className={`label-caps self-start px-2 py-0.5 ${look.tag}`}>{joinTri(look.label, langs)}</span>
          <TriText tri={side.claim} variant="claim" />
        </header>

        <div className="flex flex-col gap-8">
          {side.quotes.map((q, i) => (
            <div key={i} className={i > 0 ? "border-t border-stone pt-8" : ""}>
              <QuoteBlock quote={q} />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
