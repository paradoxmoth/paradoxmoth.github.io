import { formatDate } from "../data/formatDate";
import { localToday, topicForDate } from "../data/loadTopics";
import type { Tri } from "../data/schema";
import { Layout } from "../components/Layout";
import { SideCard } from "../components/SideCard";
import { TriText } from "../components/TriText";
import { PlaceholderIllustration } from "../illustrations/Placeholder";
import { joinTri, useLangs } from "../state/LangContext";

const TODAYS_DEBATE: Tri = { en: "Today’s debate", zh: "今日辩题", de: "Debatte des Tages" };

const LEDE: Tri = {
  en: "Two sides, each argued with a line from a book or a film. Read both before you pick one.",
  zh: "正反两方，各引一句书中或电影里的话。两边都读完，再选一边。",
  de: "Zwei Seiten, jede mit einem Satz aus Buch oder Film begründet. Lies beide, bevor du dich entscheidest.",
};

const NOT_TODAY: Tri = {
  en: "No debate is scheduled for today, so here is the most recent one.",
  zh: "今天还没有辩题，先看最近的一期。",
  de: "Für heute ist keine Debatte geplant – hier ist die letzte.",
};

const EMPTY: Tri = {
  en: "No debates yet. Check back soon.",
  zh: "还没有辩题，过几天再来看看。",
  de: "Noch keine Debatten. Schau bald wieder vorbei.",
};

export function Today() {
  const { langs } = useLangs();
  const today = localToday();
  const topic = topicForDate(today);

  if (!topic) {
    return (
      <Layout>
        <section className="rounded-card bg-ivory-light p-8">
          <TriText tri={EMPTY} variant="lede" />
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {topic.date !== today && (
        <div className="mb-6 border-l-2 border-cloud-dark pl-4">
          <TriText tri={NOT_TODAY} variant="quote" />
        </div>
      )}

      <section className="grid gap-10 rounded-card bg-manilla p-6 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-16 md:p-12">
        <div className="flex flex-col gap-6">
          <p className="label-caps text-slate-2">
            {joinTri(TODAYS_DEBATE, langs)} · <time dateTime={topic.date}>{formatDate(topic.date, langs[0])}</time>
          </p>
          <h1>
            <TriText tri={topic.question} variant="display" />
          </h1>
        </div>
        <aside className="flex flex-col justify-between gap-8 md:border-l md:border-cloud-dark/40 md:pl-10">
          <TriText tri={LEDE} variant="lede" />
          <PlaceholderIllustration className="mx-auto w-48 text-slate-2 md:w-full md:max-w-64" />
        </aside>
      </section>

      <section className="mt-20 grid gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
        <SideCard side={topic.pro} stance="pro" />
        <SideCard side={topic.con} stance="con" />
      </section>
    </Layout>
  );
}
