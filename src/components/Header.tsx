import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { alternatePath, homePath, useLocale } from "../i18n";

const Header = () => {
  const { locale, t } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const navItems = [
    { label: t.nav.about, id: "about" },
    { label: t.nav.work, id: "projects" },
    { label: t.nav.reviews, id: "testimonials" },
  ];

  const languageHref = `${alternatePath(locale)}${hash}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2 md:gap-4">
        <a
          href={homePath(locale)}
          className="font-display text-lg sm:text-xl font-semibold text-foreground flex-shrink-0"
        >
          {t.brand}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={languageHref}
            hrefLang={t.nav.languageSwitchHrefLang}
            lang={t.nav.languageSwitchLang}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            {t.nav.languageSwitch}
          </a>
          <Button size="sm" className="rounded-full px-4 lg:px-6" asChild>
            <a href="#contact">{t.nav.contact}</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden flex-shrink-0"
              aria-label={t.nav.toggleMenu}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[300px]">
            <nav className="flex flex-col gap-6 mt-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-left text-base font-medium text-foreground hover:text-accent transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={languageHref}
                hrefLang={t.nav.languageSwitchHrefLang}
                lang={t.nav.languageSwitchLang}
                onClick={() => setMobileMenuOpen(false)}
                className="text-left text-base font-medium text-foreground hover:text-accent transition-colors py-2"
              >
                {t.nav.languageSwitch}
              </a>
              <Button className="rounded-full px-6 w-fit mt-2" asChild>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  {t.nav.contact}
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Header;
