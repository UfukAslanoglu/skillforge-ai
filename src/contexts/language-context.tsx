import { createContext, useMemo, useState, type ReactNode } from "react";
import { dictionaries, type Locale, type Translations } from "@/lib/i18n";
import { readStorage, writeStorage } from "@/lib/storage";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectDefaultLocale(): Locale {
  const stored = readStorage<Locale | null>("locale", null);
  if (stored) return stored;
  const browserLang = typeof navigator !== "undefined" ? navigator.language.slice(0, 2) : "en";
  return browserLang === "tr" ? "tr" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectDefaultLocale);

  const setLocale = (next: Locale) => {
    writeStorage("locale", next);
    setLocaleState(next);
  };

  const value = useMemo(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
