import { useParams } from "react-router";
import { Layout } from "../components/Layout";
import { TopicView } from "../components/TopicView";
import { localToday, publishedTopic } from "../data/loadTopics";
import { NotFoundMessage } from "./NotFound";

export function TopicDetail() {
  const { date = "" } = useParams();
  // Future dates are treated as missing, so the archive never spoils upcoming debates.
  const topic = publishedTopic(date, localToday());

  return <Layout>{topic ? <TopicView topic={topic} /> : <NotFoundMessage />}</Layout>;
}
