import { useEffect, type ReactNode } from "react";
import { getAlternateLocale, localePaths, type Locale } from "./locale";
import { LocaleContext } from "./locale-context";
import { messages } from "./messages";

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const alternateLocale = getAlternateLocale(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        copy: messages[locale],
        homePath: localePaths[locale],
        alternateLocale,
        alternatePath: localePaths[alternateLocale],
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}
