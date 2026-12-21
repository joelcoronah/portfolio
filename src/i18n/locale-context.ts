import { createContext } from "react";
import type { Locale } from "./paths";
import type { SiteContent } from "./types";

export type LocaleContextValue = {
  locale: Locale;
  t: SiteContent;
};

export const LocaleContext = createContext<LocaleContextValue | null>(null);
