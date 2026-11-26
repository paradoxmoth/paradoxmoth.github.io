import { useState } from "react";
import { Link } from "react-router";
import { formatDate } from "../data/formatDate";
import { localToday, neighbours } from "../data/loadTopics";
import type { Topic, Tri } from "../data/schema";
import { MotifFigure, type Lean } from "../illustrations/MotifFigure";
import { joinTri, useLangs } from "../state/LangContext";
import { SideCard } from "./SideCard";
import { TriText } from "./TriText";

const TODAYS_DEBATE: Tri = { en: "Today’s debate", zh: "今日辩题", de: "Debatte des Tages" };
const DEBATE: Tri = { en: "Debate", zh: "辩题", de: "Debatte" };
const PREVIOUS: Tri = { en: "Previous", zh: "上一期", de: "Vorherige" };
const NEXT: Tri = { en: "Next", zh: "下一期", de: "Nächste" };

const LEDE: Tri = {
  en: "Two sides, each argued with a line from a book or a film. Read both before you pick one.",
  zh: "正反两方，各引一句书中或电影里的话。两边都读完，再选一边。",
  de: "Zwei Seiten, jede mit einem Satz aus Buch oder Film begründet. Lies beide, bevor du dich entscheidest.",
};

/** Hero + pro/con cards + prev/next links. Shared by the homepage and /d/:date. */
export function TopicView({ topic }: { topic: Topic }) {
  const { langs } = useLangs();
  const today = localToday();
  const { prev, next } = neighbours(topic.date, today);
  const kicker = topic.date === today ? TODAYS_DEBATE : DEBATE;
  // Hovering a side card leans the illustration toward that side (the scales tip).
  const [lean, setLean] = useState<Lean>(null);

  return (
    <>
      <section className="grid gap-10 rounded-card bg-manilla p-6 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-16 md:p-12">
        <div className="flex flex-col gap-6">
          <p className="label-caps text-slate-2">
            {joinTri(kicker, langs)} · <time dateTime={topic.date}>{formatDate(topic.date, langs[0])}</time>
          </p>
          <h1>
            <TriText tri={topic.question} variant="display" />
          </h1>
        </div>
        <aside className="flex flex-col justify-between gap-8 md:border-l md:border-cloud-dark/40 md:pl-10">
          <TriText tri={LEDE} variant="lede" />
          <MotifFigure
            key={topic.date}
            topic={topic}
            lean={lean}
            className="mx-auto aspect-square w-52 text-slate-2 md:w-full md:max-w-72"
          />
        </aside>
      </section>

      <section className="mt-20 grid gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
        {(["pro", "con"] as const).map((stance) => (
          <div key={stance} onPointerEnter={() => setLean(stance)} onPointerLeave={() => setLean(null)}>
            <SideCard side={topic[stance]} stance={stance} />
          </div>
        ))}
      </section>

      {(prev || next) && (
        <nav
          aria-label="Debates"
          className="mt-16 flex items-start justify-between gap-6 border-t-[3px] border-double border-stone pt-6"
        >
          {prev ? (
            <Link to={`/d/${prev.date}`} className="flex flex-col gap-1 text-slate">
              <span className="label-caps text-slate-2">← {joinTri(PREVIOUS, langs)}</span>
              <span className="text-sm">{formatDate(prev.date, langs[0])}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/d/${next.date}`} className="flex flex-col items-end gap-1 text-right text-slate">
              <span className="label-caps text-slate-2">{joinTri(NEXT, langs)} →</span>
              <span className="text-sm">{formatDate(next.date, langs[0])}</span>
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
