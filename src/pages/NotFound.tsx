import { Link } from "react-router";
import { Layout } from "../components/Layout";
import { TriText } from "../components/TriText";
import type { Tri } from "../data/schema";
import { joinTri, useLangs } from "../state/LangContext";

const MESSAGE: Tri = {
  en: "There is no debate here — the moth has flown elsewhere.",
  zh: "这里没有辩题——蛾子飞到别处去了。",
  de: "Hier gibt es keine Debatte – die Motte ist weitergeflogen.",
};
const TO_TODAY: Tri = { en: "Today’s debate", zh: "今日辩题", de: "Debatte des Tages" };
const TO_ARCHIVE: Tri = { en: "Archive", zh: "往期辩题", de: "Archiv" };

export function NotFoundMessage() {
  const { langs } = useLangs();
  return (
    <section className="flex flex-col gap-8 rounded-card bg-ivory-light p-8 md:p-12">
      <TriText tri={MESSAGE} variant="claim" />
      <p className="flex flex-wrap gap-x-8 gap-y-2 text-base">
        <Link to="/" className="text-slate">
          {joinTri(TO_TODAY, langs, " / ")}
        </Link>
        <Link to="/archive" className="text-slate">
          {joinTri(TO_ARCHIVE, langs, " / ")}
        </Link>
      </p>
    </section>
  );
}

export function NotFound() {
  return (
    <Layout>
      <NotFoundMessage />
    </Layout>
  );
}
