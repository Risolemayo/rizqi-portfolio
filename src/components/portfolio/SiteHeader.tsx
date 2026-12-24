import { SITE_NAME } from "@/data/site";
import { useLanguage } from "@/hooks/use-language";

import { LanguageToggle } from "./LanguageToggle";

const linkClass =
  "text-sm text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

export function SiteHeader() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <a
          href="#top"
          className="min-w-0 truncate text-sm font-semibold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {SITE_NAME}
        </a>

        <nav aria-label="Main" className="flex shrink-0 items-center gap-4 sm:gap-6">
          <a href="#work" className={`hidden sm:inline ${linkClass}`}>
            {t.nav.work}
          </a>
          <a href="#contact" className={linkClass}>
            {t.nav.contact}
          </a>
          <LanguageToggle />
          <a
            href="#contact"
            className="hidden rounded-xs bg-accent-fill px-3.5 py-2 text-sm font-medium text-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:inline-block"
          >
            {t.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
