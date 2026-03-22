import type { Lang, Bilingual } from "./types";
import { defaultLang } from "./types";
import fr from "./ui.fr.json";
import en from "./ui.en.json";

const translations: Record<Lang, Record<string, string>> = { fr, en };

/** Derive language from the current URL pathname. */
export function getLang(url: URL): Lang {
  const [, firstSegment] = url.pathname.split("/");
  return firstSegment === "en" ? "en" : defaultLang;
}

/** Get a translated UI string by key. */
export function t(lang: Lang, key: string): string {
  return translations[lang]?.[key] ?? translations[defaultLang][key] ?? key;
}

/** Resolve a Bilingual field to a plain string for the given lang. */
export function localize(field: Bilingual | string, lang: Lang): string {
  if (typeof field === "string") return field;
  return field[lang];
}

/** Get the path prefix for a given language. */
export function getLocalePath(lang: Lang): string {
  return lang === defaultLang ? "" : `/${lang}`;
}

/** Get the alternate language. */
export function getAlternateLang(lang: Lang): Lang {
  return lang === "fr" ? "en" : "fr";
}

/** Format a date string (YYYY-MM) with localized month names. */
export function formatDate(dateStr: string, lang: Lang): string {
  const [year, month] = dateStr.split("-");
  const monthKey = `month.${parseInt(month, 10)}`;
  return `${t(lang, monthKey)} ${year}`;
}
