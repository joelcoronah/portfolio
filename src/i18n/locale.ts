export type Locale = "en" | "es";

export const EN_PATH = "/";
export const ES_PATH = "/programador-valencia-carabobo/";
export const SITE_ORIGIN = "https://joelcoronah.com";

export const localePaths: Record<Locale, string> = {
  en: EN_PATH,
  es: ES_PATH,
};

export function getLocaleFromPath(pathname: string): Locale {
  const path = pathname.split("?")[0] ?? "/";
  const normalized = path.replace(/\/+$/, "") || "/";
  if (normalized === "/programador-valencia-carabobo") {
    return "es";
  }
  return "en";
}

export function getAlternateLocale(locale: Locale): Locale {
  switch (locale) {
    case "en":
      return "es";
    case "es":
      return "en";
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}

export function formatExperienceDuration(
  startDate: string,
  locale: Locale,
  endDate: string | Date = new Date().toISOString(),
): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = end.getTime() - start.getTime();
  const diffYears = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365.25));
  const diffMonths = Math.floor(
    (diffTime % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44),
  );

  switch (locale) {
    case "en":
      return `${diffYears} year${diffYears > 1 ? "s" : ""} ${diffMonths} month${diffMonths > 1 ? "s" : ""}`;
    case "es":
      return `${diffYears} año${diffYears === 1 ? "" : "s"} ${diffMonths} mes${diffMonths === 1 ? "" : "es"}`;
    default: {
      const exhaustive: never = locale;
      return exhaustive;
    }
  }
}
