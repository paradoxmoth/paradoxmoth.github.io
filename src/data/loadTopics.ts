import { TopicSchema, type Topic } from "./schema";

// Bundled at build time: every JSON file in content/topics.
const modules = import.meta.glob<unknown>("/content/topics/*.json", {
  eager: true,
  import: "default",
});

function parseAll(): Topic[] {
  const topics: Topic[] = [];
  for (const [path, raw] of Object.entries(modules)) {
    const result = TopicSchema.safeParse(raw);
    if (!result.success) {
      console.error(`[topics] ${path} failed validation`, result.error.issues);
      continue;
    }
    const fileDate = path.split("/").pop()!.replace(/\.json$/, "");
    if (fileDate !== result.data.date) {
      console.error(`[topics] ${path}: file name does not match date "${result.data.date}"`);
      continue;
    }
    topics.push(result.data);
  }
  return topics.sort((a, b) => a.date.localeCompare(b.date));
}

/** All valid topics, sorted oldest → newest. */
export const allTopics: Topic[] = parseAll();

/** The browser's local date as YYYY-MM-DD. */
export function localToday(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Today's topic, or — if none is scheduled for today — the most recent past one.
 * Never returns a future topic.
 */
export function topicForDate(date: string): Topic | undefined {
  let best: Topic | undefined;
  for (const t of allTopics) {
    if (t.date <= date) best = t;
    else break;
  }
  return best;
}
