import { localToday, topicForDate } from "../data/loadTopics";
import type { Tri } from "../data/schema";
import { Layout } from "../components/Layout";
import { TopicView } from "../components/TopicView";
import { TriText } from "../components/TriText";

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
      <TopicView topic={topic} />
    </Layout>
  );
}
