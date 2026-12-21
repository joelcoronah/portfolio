import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { useLocale } from "../i18n/useLocale";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { copy, homePath, alternateLocale, alternatePath } = useLocale();

  const navItems = [
    { label: copy.nav.about, id: "about" },
    { label: copy.nav.work, id: "projects" },
    { label: copy.nav.reviews, id: "testimonials" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2 md:gap-4">
        <a
          href={homePath}
          className="font-display text-lg sm:text-xl font-semibold text-foreground flex-shrink-0"
        >
          {copy.brand}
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
            href={alternatePath}
            hrefLang={alternateLocale}
            lang={alternateLocale}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            {copy.nav.languageSwitch}
          </a>
          <Button size="sm" className="rounded-full px-4 lg:px-6" asChild>
            <a href="#contact">{copy.nav.contact}</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden flex-shrink-0"
              aria-label={copy.nav.toggleMenu}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[280px] sm:w-[300px]"
            closeLabel={copy.nav.closeMenu}
          >
            <SheetHeader className="sr-only">
              <SheetTitle>{copy.nav.toggleMenu}</SheetTitle>
              <SheetDescription>{copy.brand}</SheetDescription>
            </SheetHeader>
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
                href={alternatePath}
                hrefLang={alternateLocale}
                lang={alternateLocale}
                onClick={() => setMobileMenuOpen(false)}
                className="text-left text-base font-medium text-foreground hover:text-accent transition-colors py-2"
              >
                {copy.nav.languageSwitch}
              </a>
              <Button className="rounded-full px-6 w-fit mt-2" asChild>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  {copy.nav.contact}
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
