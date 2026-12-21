export type Locale = "en" | "es";

export const EN_PATH = "/";
export const ES_PATH = "/programador-valencia-carabobo/";
export const SITE_ORIGIN = "https://joelcoronah.com";

export function localeFromPath(pathname: string): Locale {
  const path = pathname.split("?")[0]?.split("#")[0] ?? "/";
  if (
    path === "/programador-valencia-carabobo" ||
    path.startsWith("/programador-valencia-carabobo/")
  ) {
    return "es";
  }
  return "en";
}

export function homePath(locale: Locale): string {
  switch (locale) {
    case "en":
      return EN_PATH;
    case "es":
      return ES_PATH;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}

export function alternatePath(locale: Locale): string {
  switch (locale) {
    case "en":
      return ES_PATH;
    case "es":
      return EN_PATH;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}

export function canonicalUrl(locale: Locale): string {
  switch (locale) {
    case "en":
      return `${SITE_ORIGIN}/`;
    case "es":
      return `${SITE_ORIGIN}${ES_PATH}`;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}
