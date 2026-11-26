import { Link } from "react-router";
import { Layout } from "../components/Layout";
import { TriText } from "../components/TriText";
import { formatDate } from "../data/formatDate";
import { localToday, pastTopics } from "../data/loadTopics";
import type { Tri } from "../data/schema";
import { joinTri, useLangs } from "../state/LangContext";

const TITLE: Tri = { en: "Archive", zh: "往期辩题", de: "Archiv" };
const INTRO: Tri = {
  en: "Every debate so far, newest first.",
  zh: "以往的全部辩题，最新的在前。",
  de: "Alle bisherigen Debatten, die neueste zuerst.",
};
const TODAY_TAG: Tri = { en: "Today", zh: "今日", de: "Heute" };
const EMPTY: Tri = {
  en: "No debates yet. Check back soon.",
  zh: "还没有辩题，过几天再来看看。",
  de: "Noch keine Debatten. Schau bald wieder vorbei.",
};

export function Archive() {
  const { langs } = useLangs();
  const today = localToday();
  const topics = pastTopics(today);

  return (
    <Layout>
      <header className="flex flex-col gap-4 pb-10 md:pb-14">
        <h1 className="font-display text-display-sm font-semibold md:text-display">{joinTri(TITLE, langs, " · ")}</h1>
        <TriText tri={INTRO} variant="lede" />
      </header>

      {topics.length === 0 ? (
        <TriText tri={EMPTY} variant="quote" />
      ) : (
        <ol className="border-t-[3px] border-double border-stone">
          {topics.map((t) => (
            <li key={t.date} className="border-b border-stone">
              <Link
                to={`/d/${t.date}`}
                className="group grid gap-3 py-6 no-underline transition-colors duration-300 hover:bg-ivory-light md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 md:px-4 md:py-8"
              >
                <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                  <time dateTime={t.date} className="label-caps text-slate-2">
                    {formatDate(t.date, langs[0])}
                  </time>
                  {t.date === today && (
                    <span className="label-caps bg-clay px-2 py-0.5 text-slate">{joinTri(TODAY_TAG, langs)}</span>
                  )}
                </div>
                <div className="underline-offset-[0.18em] group-hover:underline">
                  <TriText tri={t.question} variant="listing" />
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </Layout>
  );
}
