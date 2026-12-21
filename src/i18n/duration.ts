import type { Locale } from "./paths";

export function calculateExperienceYearsAndMonths(
  startDate: string,
  locale: Locale,
  endDate: string | Date = new Date().toISOString(),
) {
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
