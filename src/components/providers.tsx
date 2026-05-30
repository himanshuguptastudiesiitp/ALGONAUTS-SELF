"use client";

import { useEffect, type ReactNode } from "react";
import { I18nProvider, useTranslation } from "@/context/i18n";

export function Providers({ children }: { children: ReactNode }) {
  return <I18nProvider>{children}</I18nProvider>;
}

export function HtmlLangUpdater() {
  const { lang } = useTranslation();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
