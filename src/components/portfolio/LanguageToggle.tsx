import { A11Y_LABELS, LANGUAGES } from "@/data/site";
import { useLanguage } from "@/hooks/use-language";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={A11Y_LABELS[lang].language}
      className="flex shrink-0 items-stretch rounded-xs border border-hairline text-xs font-medium tracking-wide"
    >
      {LANGUAGES.map((language, index) => {
        const active = language.code === lang;
        return (
          <button
            key={language.code}
            type="button"
            lang={language.code}
            aria-pressed={active}
            aria-label={language.name}
            onClick={() => setLang(language.code)}
            className={cn(
              "px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              index > 0 && "border-l border-hairline",
              active ? "bg-ink text-background" : "text-ink-secondary hover:text-ink",
            )}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
