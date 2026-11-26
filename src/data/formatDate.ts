import type { Lang } from "./schema";

const LOCALES: Record<Lang, string> = { en: "en-GB", zh: "zh-CN", de: "de-DE" };

/** "2026-11-27" → "27 November 2026" / "2026年11月27日" / "27. November 2026". */
export function formatDate(date: string, lang: Lang): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(LOCALES[lang], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}
