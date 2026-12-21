import { renderToString } from "react-dom/server";
import Index from "./pages/Index";
import { LocaleProvider, localeFromPath } from "./i18n";

// Renders a localized homepage to HTML during `npm run build`. The client still
// mounts with createRoot, so this snapshot is the markup crawlers see
// before JavaScript runs.
export function render(url: string): string {
  const path = url.split("?")[0] ?? "/";
  const locale = localeFromPath(path);
  const isEnglishHome = path === "/" || path === "";
  const isSpanishHome =
    path === "/programador-valencia-carabobo" ||
    path === "/programador-valencia-carabobo/";

  if (!isEnglishHome && !isSpanishHome) {
    return "";
  }

  return renderToString(
    <LocaleProvider locale={locale}>
      <Index />
    </LocaleProvider>,
  );
}
