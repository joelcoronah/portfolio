import { createContext } from "react";
import type { Locale } from "./locale";
import type { Messages } from "./messages";

export type LocaleContextValue = {
  locale: Locale;
  copy: Messages;
  homePath: string;
  alternateLocale: Locale;
  alternatePath: string;
};

export const LocaleContext = createContext<LocaleContextValue | null>(null);
