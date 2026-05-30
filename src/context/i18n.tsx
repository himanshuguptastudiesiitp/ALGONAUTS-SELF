"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { en } from "@/data/translations/en";
import { hi } from "@/data/translations/hi";
import { ta } from "@/data/translations/ta";
import { te } from "@/data/translations/te";
import { bn } from "@/data/translations/bn";
import { mr } from "@/data/translations/mr";

const translations: Record<string, Record<string, unknown>> = {
  en, hi, ta, te, bn, mr,
};

function lookup(obj: unknown, path: string): string | null {
  const keys = path.split(".");
  let current = obj;
  for (const key of keys) {
    if (current == null || typeof current !== "object") return null;
    if (!(key in current)) return null;
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === "string" ? current : null;
}

interface I18nContextValue {
  lang: string;
  setLang: (code: string) => void;
  t: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState("en");

  const t = useCallback((path: string): string => {
    return lookup(translations[lang], path) ?? lookup(translations["en"], path) ?? path;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useTranslation must be used within an I18nProvider");
  }
  return context;
}
