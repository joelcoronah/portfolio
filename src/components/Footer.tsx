import { useLocale } from "../i18n";

const Footer = () => {
  const { t } = useLocale();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg font-semibold text-foreground">
          {t.brand}
        </p>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Joel Corona. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
