"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries } from "./translations";
import type { Locale } from "./site-data";

const STORAGE_KEY = "timoshka-locale";

type I18nContextValue = {
  locale: Locale;
  t: (typeof dictionaries)["ru"];
  setLocale: (locale: Locale) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function readStoredLocale(): Locale | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "ru" || value === "kk" ? value : null;
  } catch {
    return null;
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Сервер и первый клиентский рендер всегда на русском — так нет ошибок гидратации.
  const [locale, setLocaleState] = useState<Locale>("ru");

  useEffect(() => {
    const stored = readStoredLocale();
    if (stored && stored !== "ru") setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = dictionaries[locale].meta.htmlLang;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* приватный режим — язык просто не запомнится */
    }
  }, []);

  const value = useMemo(
    () => ({ locale, t: dictionaries[locale], setLocale }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
