import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { LocaleProvider } from "./i18n/LocaleContext";
import { getLocaleFromPath } from "./i18n/locale";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);

  return (
    <LocaleProvider locale={locale}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/programador-valencia-carabobo" element={<Index />} />
        <Route path="/programador-valencia-carabobo/" element={<Index />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </LocaleProvider>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
