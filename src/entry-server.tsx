import { renderToString } from "react-dom/server";
import Index from "./pages/Index";

// Renders the homepage to HTML during `npm run build`. The client still
// mounts with createRoot, so this snapshot is the markup crawlers see
// before JavaScript runs.
export function render(url: string): string {
  const path = url.split("?")[0] ?? "/";
  if (path !== "/" && path !== "") {
    return "";
  }
  return renderToString(<Index />);
}
