/**
 * npm run validate — checks every file in content/topics (PLAN.md §6).
 *
 * Errors (exit code 1, blocks deploy):
 *   1. file fails the zod schema (includes: all three languages non-empty, 1–2 quotes per side)
 *   2. file name ≠ date, or the date is not a real calendar date
 *   3. film quotes: English over 20 words, or publicDomain not false
 *   4. motif id unknown, or its category doesn't match the illustration
 * Warnings (reported, don't block):
 *   - dates in the next 30 days with no topic
 *   - topics without a motif
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { TopicSchema, type Topic } from "../src/data/schema.ts";
import { MOTIF_CATALOG } from "../src/illustrations/catalog.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const TOPICS_DIR = join(ROOT, "content", "topics");
const FILM_MAX_WORDS = 20;
const LOOKAHEAD_DAYS = 30;

const errors: string[] = [];
const warnings: string[] = [];

function isRealDate(s: string): boolean {
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function addDays(date: string, n: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

function localToday(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

function checkTopic(file: string, topic: Topic) {
  const where = file;
  const expected = file.replace(/\.json$/, "");
  if (topic.date !== expected) errors.push(`${where}: date "${topic.date}" does not match the file name`);
  if (!isRealDate(topic.date)) errors.push(`${where}: "${topic.date}" is not a real date`);

  for (const stance of ["pro", "con"] as const) {
    topic[stance].quotes.forEach((q, i) => {
      if (q.kind !== "film") return;
      const label = `${where}: ${stance}.quotes[${i}] (film, ${q.source.work})`;
      const words = wordCount(q.text.en);
      if (words > FILM_MAX_WORDS) errors.push(`${label}: English is ${words} words, max ${FILM_MAX_WORDS}`);
      if (q.publicDomain !== false) errors.push(`${label}: film quotes must have "publicDomain": false`);
    });
  }

  if (!topic.motif) {
    warnings.push(`${where}: no motif (a fallback illustration will be used)`);
  } else {
    const category = (MOTIF_CATALOG as Record<string, string>)[topic.motif.id];
    if (!category) {
      errors.push(`${where}: unknown motif id "${topic.motif.id}" (known: ${Object.keys(MOTIF_CATALOG).join(", ")})`);
    } else if (category !== topic.motif.category) {
      errors.push(`${where}: motif "${topic.motif.id}" is ${category}, not ${topic.motif.category}`);
    }
  }
}

const files = readdirSync(TOPICS_DIR).filter((f) => f.endsWith(".json")).sort();
const dates = new Set<string>();

for (const file of files) {
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(join(TOPICS_DIR, file), "utf8"));
  } catch (e) {
    errors.push(`${file}: invalid JSON — ${(e as Error).message}`);
    continue;
  }
  const parsed = TopicSchema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`${file}: ${issue.path.join(".") || "(root)"} — ${issue.message}`);
    }
    continue;
  }
  if (dates.has(parsed.data.date)) errors.push(`${file}: duplicate date ${parsed.data.date}`);
  dates.add(parsed.data.date);
  checkTopic(file, parsed.data);
}

const today = localToday();
const missing: string[] = [];
for (let i = 0; i < LOOKAHEAD_DAYS; i++) {
  const d = addDays(today, i);
  if (!dates.has(d)) missing.push(d);
}
if (missing.length) {
  warnings.push(`${missing.length} of the next ${LOOKAHEAD_DAYS} days have no topic: ${missing.join(", ")}`);
}

const dir = relative(process.cwd(), TOPICS_DIR) || TOPICS_DIR;
for (const w of warnings) console.warn(`⚠  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✗  ${e}`);
  console.error(`\n${errors.length} error(s) in ${files.length} file(s) under ${dir}.`);
  process.exit(1);
}
console.log(`✓  ${files.length} topics in ${dir} are valid.`);
