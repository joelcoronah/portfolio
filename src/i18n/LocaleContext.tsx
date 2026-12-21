import { useEffect, type ReactNode } from "react";
import { en } from "./en";
import { es } from "./es";
import { LocaleContext } from "./locale-context";
import type { Locale } from "./paths";
import type { SiteContent } from "./types";

const contentByLocale: Record<Locale, SiteContent> = {
  en,
  es,
};

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const t = contentByLocale[locale];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  return (
    <LocaleContext.Provider value={{ locale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}
