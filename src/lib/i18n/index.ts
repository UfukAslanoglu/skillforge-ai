import en from "./en";
import tr from "./tr";

export type Locale = "en" | "tr";
export type Translations = typeof en;

export const dictionaries: Record<Locale, Translations> = { en, tr };

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
};

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}

export function toIntlLocale(locale: Locale): string {
  return locale === "tr" ? "tr-TR" : "en-US";
}

export function toIntlRelativeLocale(locale: Locale): string {
  return locale === "tr" ? "tr" : "en";
}
