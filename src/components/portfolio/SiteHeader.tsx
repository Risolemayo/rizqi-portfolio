import { useState } from "react";

import { DEFAULT_LANGUAGE, site, type Language } from "@/data/site";

import { LanguageToggle } from "./LanguageToggle";

export function SiteHeader() {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <a
          href="#top"
          className="min-w-0 truncate text-sm font-semibold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {site.name}
        </a>

        <nav aria-label="Main" className="flex shrink-0 items-center gap-4 sm:gap-6">
          {site.nav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={
                (index === 0 ? "hidden sm:inline " : "") +
                "text-sm text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              }
            >
              {item.label}
            </a>
          ))}
          <LanguageToggle value={language} onChange={setLanguage} />
          <a
            href={site.cta.href}
            className="hidden rounded-xs bg-accent-fill px-3.5 py-2 text-sm font-medium text-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:inline-block"
          >
            {site.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
