import { renderToString } from "react-dom/server";
import Index from "./pages/Index";
import { LocaleProvider } from "./i18n/LocaleContext";
import { getLocaleFromPath } from "./i18n/locale";

// Renders a locale homepage to HTML during `npm run build`. The client still
// mounts with createRoot, so this snapshot is the markup crawlers see
// before JavaScript runs.
export function render(url: string): string {
  const path = url.split("?")[0] ?? "/";
  const locale = getLocaleFromPath(path);
  const normalized = path.replace(/\/+$/, "") || "/";

  if (normalized !== "/" && normalized !== "/programador-valencia-carabobo") {
    return "";
  }

  return renderToString(
    <LocaleProvider locale={locale}>
      <Index />
    </LocaleProvider>,
  );
}
