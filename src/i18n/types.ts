export type Lang = "fr" | "en";

export interface Bilingual {
  fr: string;
  en: string;
}

export const defaultLang: Lang = "fr";
export const languages: Lang[] = ["fr", "en"];
